# 010 — [BE-2.4] Modul `Voucher` & Engine Validasi Diskon Deterministik (`GET /vouchers`, `POST /vouchers/validate`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-2.4` |
| **Fase** | Fase 2 — Modul Master & Katalog Multi-Branch: Branch, Menu & Voucher |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`007-be-branch-module-multi-branch.md`](./007-be-branch-module-multi-branch.md) (`BE-2.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (`branch_id` nullable = global / spesifik cabang), `Frontend` (`FE-1.2` `voucher.schema.ts`, `FE-4.3` `M4b`, `FE-5.5` `M18c`) |
| **Referensi** | `backend/app/Modules/Branch/`, [`docs/PRD.md`](../../PRD.md#33-table-deposit-vs-menu-pre-order-and-vouchers), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#e-voucherschemats-locked--per-cabang) |
| **Pasangan Result** | `docs/result/backend/010-be-voucher-domain-client-validation.md` |

---

## Tujuan & Konteks Singkat

Membangun modul domain **`Voucher`** lengkap dengan mesin validasi dan kalkulasi diskon deterministik (`VoucherCalculationService`) — memperbaiki potensi inkonsistensi angka mockup (`A3`) dengan memastikan seluruh perhitungan persentase (`max_discount` cap) maupun potongan nominal tetap (`fixed`) dilakukan secara deterministik berbasis integer Rupiah dan dapat di-reuse oleh modul `Reservation`.

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/Voucher/` + registrasi `VoucherModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
- PHP 8.3 Backed Enums:
  - `VoucherDiscountType`: `percentage`, `fixed`
  - `VoucherAppliesTo`: `preorder_menu`, `table_deposit`, `all_bookings`
  - `VoucherTargetGuest`: `all`, `new_guests`, `returning_vip`
- Migration tabel `vouchers`:
  - `id` (`uuid`, PK)
  - `branch_id` (`string(32)`, nullable FK → `branches.id` — `null` berarti berlaku di seluruh cabang)
  - `code` (`string(32)`, unique, selalu tersimpan UPPERCASE)
  - `title` (`string(120)`)
  - `description` (`string(300)`)
  - `discount_type` (`string(20)`)
  - `discount_value` (`unsignedInteger`)
  - `applies_to` (`string(25)`)
  - `target_guest` (`string(25)`)
  - `min_spend` (`unsignedInteger`, default `0`)
  - `max_discount` (`unsignedInteger`, nullable)
  - `valid_until` (`timestamp`, nullable — `null` berarti `"No Expiry"`)
  - `usage_quota` (`unsignedInteger`, nullable — `null` berarti unlimited)
  - `used_count` (`unsignedInteger`, default `0`)
  - `is_active` (`boolean`, default `true`)
  - `timestamps`
  - Index pada `(is_active, branch_id, valid_until)`.
- Service lintas modul `VoucherServiceInterface` + `VoucherCalculationService`:
  - `validateAndCalculate(string $code, int $subtotal, string $bookingType, string $branchId, ?User $user = null): VoucherValidationResult`.
  - Cek berurutan: eksistensi (case-insensitive normalize uppercase), `is_active`, `branch_id` match (null atau sama), `valid_until` belum lewat, `usage_quota` belum habis (`used_count < usage_quota`), `applies_to` cocok (`all_bookings` atau sama dengan `booking_type`), `min_spend` terpenuhi (`subtotal >= min_spend`), `target_guest` (untuk `new_guests`/`returning_vip`).
  - Kalkulasi:
    - `percentage`: `$raw = (int) floor(($subtotal * $voucher->discount_value) / 100); $discount = $voucher->max_discount !== null ? min($raw, $voucher->max_discount) : $raw; $discount = min($discount, $subtotal);`
    - `fixed`: `$discount = min($voucher->discount_value, $subtotal);`
  - Helper atomik `incrementUsage(string $voucherId): bool` (menggunakan `WHERE id = ? AND (usage_quota IS NULL OR used_count < usage_quota)` untuk mencegah race condition kuota).
- Endpoint Client:
  - `GET /api/v1/vouchers` (filter `branch_id`, hanya mengembalikan voucher aktif, belum expired, dan kuota masih tersedia).
  - `POST /api/v1/vouchers/validate` (menerima `{ code, subtotal, booking_type, branch_id? }`, mengembalikan `ValidateVoucherResponse`: `{ valid, voucher, discount_amount, reason }`).

### Out of Scope / Non-Scope
- Endpoint Admin CRUD Voucher & Toggle (`GET/POST/PUT /api/v1/admin/vouchers`, `PATCH .../toggle`) — dikerjakan pada [`BE-2.5`](./011-be-admin-voucher-manager.md).

## Target File

- **Create**:
  - `backend/app/Modules/Voucher/Domain/Enums/VoucherDiscountType.php`
  - `backend/app/Modules/Voucher/Domain/Enums/VoucherAppliesTo.php`
  - `backend/app/Modules/Voucher/Domain/Enums/VoucherTargetGuest.php`
  - `backend/app/Modules/Voucher/Database/Migrations/2026_12_23_000005_create_vouchers_table.php`
  - `backend/app/Modules/Voucher/Database/Factories/VoucherFactory.php`
  - `backend/app/Modules/Voucher/Infrastructure/Models/Voucher.php`
  - `backend/app/Modules/Voucher/Application/Contracts/VoucherServiceInterface.php`
  - `backend/app/Modules/Voucher/Application/DTO/VoucherValidationResult.php`
  - `backend/app/Modules/Voucher/Application/Services/VoucherCalculationService.php`
  - `backend/app/Modules/Voucher/Infrastructure/Http/Controllers/ClientVoucherController.php`
  - `backend/app/Modules/Voucher/Infrastructure/Http/Requests/ValidateVoucherRequest.php`
  - `backend/app/Modules/Voucher/Infrastructure/Http/Resources/VoucherResource.php`
  - `backend/app/Modules/Voucher/Infrastructure/Providers/VoucherModuleServiceProvider.php`
  - `backend/app/Modules/Voucher/Infrastructure/Routes/vouchers.php`
  - `backend/tests/Unit/Voucher/VoucherCalculationServiceTest.php`
  - `backend/tests/Feature/Voucher/ClientVoucherEndpointTest.php`
- **Modify**:
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `GET /api/v1/vouchers` *(Public, `throttle:120,1`)* — query `branch_id?`.
  - `POST /api/v1/vouchers/validate` *(Public, `throttle:60,1`)* — body `{ code, subtotal, booking_type, branch_id? }`.
- **Kontrak `ValidateVoucherResponse` (`data`)**:
  - Saat valid (`200 OK`): `{ valid: true, voucher: {...}, discount_amount: 103500, reason: null }`.
  - Saat tidak memenuhi syarat (`200 OK` sesuai skema frontend agar UI menampilkan alasan informatif di `M4b`): `{ valid: false, voucher: null, discount_amount: 0, reason: "Minimum spend Rp 200.000 required" }`.
- **Keamanan**: Seluruh diskon aktual saat pembuatan reservasi (`BE-4.1`) **selalu dihitung ulang di server** via `VoucherCalculationService` (tidak pernah mempercayai `discount_amount` dari client).

## Spesifikasi Teknis Detail

1. Buat 3 Backed Enum, migration `vouchers`, model `Voucher` (`HasUuids`), dan `VoucherFactory`.
2. Implementasikan `VoucherCalculationService` dengan uji batas lengkap: percentage tanpa cap, percentage dengan `max_discount` cap, fixed melebihi subtotal (di-clamp ke `subtotal`), expired, inactive, quota habis, `applies_to` mismatch, `branch_id` mismatch, dan `min_spend` kurang.
3. Implementasikan `incrementUsage()` secara atomik berbasis SQL conditional update (`DB::table('vouchers')->where('id', ...)->where(...)->increment('used_count')`) agar aman pada request konkuren.
4. Daftarkan `VoucherModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.

## Acceptance Criteria

- [ ] Unit test `VoucherCalculationServiceTest` mencakup seluruh cabang kalkulasi (percentage + cap, fixed, min spend, expiry, quota, applies_to, branch scope).
- [ ] `POST /api/v1/vouchers/validate` untuk `DINE15` (15% off) pada subtotal `Rp 690.000` menghasilkan `discount_amount = 103500` (bukan angka typo mockup).
- [ ] `GET /api/v1/vouchers?branch_id=senopati` mengembalikan voucher global (`branch_id = null`) dan voucher khusus `senopati`, tanpa mengembalikan voucher cabang lain atau voucher nonaktif/expired.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="VoucherCalculationServiceTest|ClientVoucherEndpointTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh unit & feature test Voucher Client hijau, PHPStan Level 8 0 error, Pint 0 diff.
