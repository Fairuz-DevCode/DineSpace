# 011 — [BE-2.5] Admin Voucher CRUD & Toggle Aktif (`A17–A18`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-2.5` |
| **Fase** | Fase 2 — Modul Master & Katalog Multi-Branch: Branch, Menu & Voucher |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`004-be-rbac-roles-portal-isolation-middleware.md`](./004-be-rbac-roles-portal-isolation-middleware.md) (`BE-0.4`), [`010-be-voucher-domain-client-validation.md`](./010-be-voucher-domain-client-validation.md) (`BE-2.4`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (`branch_id` nullable = global / spesifik cabang), **`DG-4` [Locked]** (`A17–A18`), `Frontend` (`FE-6.6` Admin Vouchers Manager) |
| **Referensi** | `backend/app/Modules/Voucher/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#e-voucherschemats-locked--per-cabang) |
| **Pasangan Result** | `docs/result/backend/011-be-admin-voucher-manager.md` |

---

## Tujuan & Konteks Singkat

Menyediakan endpoint operasional Admin Portal untuk membuat, memperbarui, melihat seluruh daftar voucher (termasuk nonaktif/habis kuota), dan melakukan instant toggle status `is_active` (`A17–A18`) di balik otorisasi `auth:sanctum` + `staff.only`.

## Scope & Non-Scope

### In Scope
- 4 Endpoint Admin di modul `Voucher` (`auth:sanctum` + `staff.only`):
  - `GET /api/v1/admin/vouchers`: list semua voucher (filter `branch_id`, `is_active`, `search` by code/title).
  - `POST /api/v1/admin/vouchers`: create voucher baru (`UpsertVoucherRequestSchema`).
  - `PUT /api/v1/admin/vouchers/{id}`: update voucher eksisting.
  - `PATCH /api/v1/admin/vouchers/{id}/toggle`: toggle `is_active` (menerima opsional `{ is_active: bool }` atau auto-flip nilai saat ini) untuk optimistic update UI `A17`.
- Validasi ketat `UpsertVoucherRequest`:
  - `code`: auto-uppercase (`prepareForValidation`), panjang `3..32`, alfanumerik/dash/underscore, `unique:vouchers,code` (ignore self saat update).
  - `discount_value`: `> 0`; bila `discount_type === 'percentage'`, wajib `<= 100`.
  - `max_discount`: nullable integer `>= 0`.
  - `usage_quota`: nullable integer `>= 1` (saat update, jika tidak null wajib `>= used_count`).
  - `branch_id`: nullable, jika diisi wajib `exists:branches,id`.
- Feature tests untuk CRUD, validasi persentase > 100%, unique code, toggle aktif, dan isolasi role `customer` (`403`).

### Out of Scope / Non-Scope
- Penghapusan permanen voucher yang sudah pernah dipakai reservasi (cukup nonaktifkan via `toggle`).

## Target File

- **Create**:
  - `backend/app/Modules/Voucher/Application/Actions/CreateVoucherAction.php`
  - `backend/app/Modules/Voucher/Application/Actions/UpdateVoucherAction.php`
  - `backend/app/Modules/Voucher/Application/Actions/ToggleVoucherAction.php`
  - `backend/app/Modules/Voucher/Infrastructure/Http/Controllers/AdminVoucherController.php`
  - `backend/app/Modules/Voucher/Infrastructure/Http/Requests/UpsertVoucherRequest.php`
  - `backend/app/Modules/Voucher/Infrastructure/Http/Requests/ToggleVoucherRequest.php`
  - `backend/tests/Feature/Voucher/AdminVoucherManagerTest.php`
- **Modify**:
  - `backend/app/Modules/Voucher/Infrastructure/Routes/vouchers.php`

## Kontrak Data, API & Keamanan

- **Endpoint API (`auth:sanctum`, `staff.only`)**:
  - `GET /api/v1/admin/vouchers` (`throttle:120,1`)
  - `POST /api/v1/admin/vouchers` (`throttle:30,1`) → `201 Created`
  - `PUT /api/v1/admin/vouchers/{id}` (`throttle:30,1`) → `200 OK`
  - `PATCH /api/v1/admin/vouchers/{id}/toggle` (`throttle:60,1`) → `200 OK`
- **Keamanan**: Hanya role `admin|staff|host` yang diizinkan; `used_count` bersifat read-only (tidak boleh ditimpa dari request payload).

## Spesifikasi Teknis Detail

1. Normalisasi `code` menjadi `strtoupper(trim($code))` di `UpsertVoucherRequest::prepareForValidation()`.
2. Terapkan custom validation rule saat `discount_type === 'percentage'` agar `discount_value` tidak melebihi `100`.
3. Pada `ToggleVoucherAction`, gunakan explicit boolean bila dikirim di body `{ is_active }` (agar idempotent saat retry) atau toggle `!$voucher->is_active` bila body kosong.
4. Tulis feature test mencakup create, update, duplicate code `422`, percentage `150` ditolak `422`, toggle nonaktif menyebabkan `POST /api/v1/vouchers/validate` mengembalikan `valid: false`, dan penolakan `403` untuk `customer`.

## Acceptance Criteria

- [ ] Seluruh operasi CRUD & toggle voucher admin berfungsi dengan respons `VoucherResource` lengkap.
- [ ] Voucher yang dinonaktifkan lewat `/toggle` langsung gagal divalidasi di endpoint client `POST /api/v1/vouchers/validate`.
- [ ] Customer biasa menerima `403 FORBIDDEN`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="AdminVoucherManagerTest|ClientVoucherEndpointTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test modul `Voucher` hijau, PHPStan Level 8 0 error, Pint 0 diff.
