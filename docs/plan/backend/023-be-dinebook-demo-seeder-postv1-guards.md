# 023 — [BE-6.1] DineBook Realistic Demo Seeder (3 Cabang, Floor Plan, Menu, Voucher, Users) & Post-v1 Guards

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-6.1` |
| **Fase** | Fase 6 — Seeder Realistis, Sinkronisasi OpenAPI/DTO & Quality Gate Final |
| **Owner Bot** | `Backend` *(Handoff environment seed ke `Frontend` & `Testing`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`009-be-admin-menu-stock-manager.md`](./009-be-admin-menu-stock-manager.md) (`BE-2.3`), [`011-be-admin-voucher-manager.md`](./011-be-admin-voucher-manager.md) (`BE-2.5`), [`012-be-floor-plan-schema-availability.md`](./012-be-floor-plan-schema-availability.md) (`BE-3.1`), [`014-be-reservation-core-creation-walkin-authz.md`](./014-be-reservation-core-creation-walkin-authz.md) (`BE-4.1`), [`019-be-payment-midtrans-webhook-idempotency.md`](./019-be-payment-midtrans-webhook-idempotency.md) (`BE-5.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (3 cabang), **`DG-4` [Locked]** (verifikasi Post-v1 flags default `false`), **`DG-5` [Locked]** (kategori `snack`), `Testing` (data deterministik `E2E-1..5`) |
| **Referensi** | `backend/database/seeders/DatabaseSeeder.php`, [`docs/plan/frontend/009-fe-mock-fixtures-zustand-stores.md`](../frontend/009-fe-mock-fixtures-zustand-stores.md), [`docs/PRD.md`](../../PRD.md) |
| **Pasangan Result** | `docs/result/backend/023-be-dinebook-demo-seeder-postv1-guards.md` |

---

## Tujuan & Konteks Singkat

Menyediakan **DineBook Realistic Demo Seeder** yang idempotent dan 1:1 selaras dengan aset `.figcraft` serta mock fixtures Frontend (`FE-1.5`) sehingga integrasi live API (`VITE_USE_MOCK=false`) dan pengujian E2E Playwright (`E2E-1` s.d. `E2E-5`) memiliki data cabang, koordinat peta meja 2D SVG, menu 5 kategori (termasuk `snack`), voucher (`DINE15`, `WEEKEND50`, `WELCOME10`), akun staf/customer, dan sampel booking realistis, sekaligus memverifikasi guardrail feature flag Post-v1 (`DG-4`).

## Scope & Non-Scope

### In Scope
- Pembuatan `DineBookSeeder` (idempotent — aman dijalankan berulang kali dengan `firstOrCreate`/`updateOrCreate`, dipanggil dari `DatabaseSeeder` tanpa merusak assertion `DatabaseSeederTest` eksisting):
  1. **3 Branches (`DG-1`)**: `senopati` (`DineBook Senopati`, default), `kemang` (`DineBook Kemang`), `pik2` (`DineBook PIK 2`) dengan `hero_image_url` mengarah ke aset resmi `/images/branches/...`.
  2. **Floor Plan per Cabang**: 3 zona (`indoor`, `outdoor`, `vip`) × meja lengkap (`T1`–`T6`, `O1`–`O4`, `V1`–`V2`) dengan koordinat `pos_x`/`pos_y` dalam kanvas `0..718 × 0..300`, `shape` (`round|square|rectangle`), dan kapasitas bervariasi (`2`, `4`, `6`, `8`, `10` kursi).
  3. **Menu Catalog per Cabang (`DG-5`)**: Minimal 10–12 hidangan realistis `.figcraft` lintas tepat 5 kategori (`wagyu`, `seafood`, `dessert`, `drinks`, `snack` — termasuk `A5 Wagyu Truffle Don`, `Crispy Truffle Fries` berkategori `snack`, item `is_signature = true`, dan 1 item `is_available = false` untuk menguji badge `Sold Out`).
  4. **Vouchers**: `DINE15` (15% off pre-order, max discount Rp 150.000, min spend Rp 200.000), `WEEKEND50` (Rp 50.000 fixed, all bookings), `WELCOME10` (10% off new guests, no expiry).
  5. **Demo Users & Staff**:
     - Admin: `admin@dinebook.com` / `password123` (`role: admin`, `staff_code: STF-001`, `assigned_branch_id: senopati`, `current_shift: Full Day · 11–23`).
     - Host: `host@dinebook.com` / `password123` (`role: host`, `staff_code: STF-014`, `assigned_branch_id: senopati`, `current_shift: Dinner · 17–23`).
     - Customer: `customer@dinebook.com` / `password123` (`role: customer`, `whatsapp_number: +6281234567890`, `membership_tier: Gold Member`, dietary `['halal', 'no_peanuts']`).
  6. **Sample Reservations & Payments**: Beberapa reservasi realistis (`upcoming`, `seated`, `completed`, `no_show`, `cancelled`) pada cabang `senopati` termasuk booking referensi `DB-2026-8412` agar layar `A1` Analytics, `A2` Bookings, dan `M14` History langsung kaya data saat demo/E2E.
- Feature test `DineBookSeederAndPostV1GuardsTest` yang memverifikasi:
  - `php artisan db:seed` idempotent bila dijalankan 2x berturut-turut.
  - Seluruh flag Post-v1 (`waitlist_management`, `shift_crud`, `table_coordinate_crud`) bernilai `false` secara default dan tidak ada route Post-v1 yang terekspos tanpa flag aktif (`DG-4`).

### Out of Scope / Non-Scope
- Data seeding produksi dengan kredensial nyata (seeder demo hanya untuk `local`/`staging`/`testing`; tambahkan guard atau dokumentasi env).

## Target File

- **Create**:
  - `backend/database/seeders/DineBookSeeder.php`
  - `backend/tests/Feature/Core/DineBookSeederAndPostV1GuardsTest.php`
- **Modify**:
  - `backend/database/seeders/DatabaseSeeder.php`

## Kontrak Data, API & Keamanan

- **Koordinasi `Testing`**: Dokumentasikan akun demo dan kode voucher (`DINE15`, `WEEKEND50`, `WELCOME10`) serta booking sample (`DB-2026-8412`) di hasil eksekusi agar dipakai langsung oleh Playwright E2E `E2E-1..5`.
- **Decision Gates**: Memvalidasi `DG-1`, `DG-4`, dan `DG-5` end-to-end pada dataset awal.

## Spesifikasi Teknis Detail

1. Panggil `BranchSeeder` lalu seed `dining_areas`, `dining_tables`, `menu_items`, `vouchers`, demo users, dan sample reservations/payments secara deterministik.
2. Pastikan `DineBookSeeder` tetap menjaga user & role bawaan `DatabaseSeeder` (`admin@example.com`, `Super Admin`, dll.) agar `DatabaseSeederTest` eksisting tetap hijau.
3. Verifikasi `GET /api/v1/branches`, `GET /api/v1/menu`, `GET /api/v1/vouchers`, `GET /api/v1/floor-plan/availability`, dan `GET /api/v1/admin/analytics/dashboard` mengembalikan data bermakna langsung setelah `migrate:fresh --seed`.

## Acceptance Criteria

- [ ] `php artisan migrate:fresh --seed` dan pengulangan `php artisan db:seed` sukses tanpa duplikasi error.
- [ ] Seluruh 3 cabang, 5 kategori menu (termasuk `snack`), 3 voucher utama, koordinat floor plan, dan akun demo siap dipakai Frontend & E2E Testing.
- [ ] Seluruh flag Post-v1 default `false` pada `GET /api/v1/config`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="DineBookSeederAndPostV1GuardsTest|DatabaseSeederTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seeder idempotent & test Post-v1 guardrails hijau; PHPStan Level 8 0 error; Pint 0 diff.
