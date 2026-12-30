# 005 — [TEST-005] QA Backend Branch, Menu & Voucher Multi-Cabang (`BE-007`–`BE-011`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-005` (`005-qa-be-007-011-branch-menu-voucher`) |
| **Domain** | `Testing` (QA Backend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan BE** | [`007-be-branch-module-multi-branch.md`](../backend/007-be-branch-module-multi-branch.md), [`008-be-menu-domain-client-catalog.md`](../backend/008-be-menu-domain-client-catalog.md), [`009-be-admin-menu-stock-manager.md`](../backend/009-be-admin-menu-stock-manager.md), [`010-be-voucher-domain-client-validation.md`](../backend/010-be-voucher-domain-client-validation.md), [`011-be-admin-voucher-manager.md`](../backend/011-be-admin-voucher-manager.md) |
| **Referensi Plan FE Terkait** | [`018-fe-client-splash-discovery-landing.md`](../frontend/018-fe-client-splash-discovery-landing.md), [`019-fe-client-menu-catalog-detail.md`](../frontend/019-fe-client-menu-catalog-detail.md), [`020-fe-client-cart-vouchers-notes.md`](../frontend/020-fe-client-cart-vouchers-notes.md), [`033-fe-admin-menu-stock-vouchers-manager.md`](../frontend/033-fe-admin-menu-stock-vouchers-manager.md) |
| **Standar Acuan** | [`../backend/README.md`](../backend/README.md), [`../README.md`](../README.md) (`DG-1`, `DG-4`, `DG-5`, Aturan Per Cabang) |
| **Target Result** | `docs/result/testing/005-qa-be-007-011-branch-menu-voucher.md` |

---

## Tujuan & Referensi

Memverifikasi modul master & katalog multi-cabang Backend pada [`BE-007`](../backend/007-be-branch-module-multi-branch.md) s.d. [`BE-011`](../backend/011-be-admin-voucher-manager.md): daftar cabang (`senopati`, `kemang`, `pik2`), katalog menu client & admin CRUD + instant stock toggle per cabang (`branch_id`), konsistensi enum `MenuCategory` (`wagyu`, `seafood`, `dessert`, `drinks`, `snack` — tanpa `sides`), serta engine validasi voucher deterministik dan admin voucher manager.

## Prasyarat / Environment

- Implementasi `BE-007`–`BE-011` dan migrasi/seeder dasar cabang, menu, serta voucher sudah tersedia.
- Environment test PHPUnit, Laravel Pint, dan PHPStan Level 8 aktif.

## Skenario Uji

### 1. Happy Path
- **Branch (`BE-007`)**: `GET /api/v1/branches` mengembalikan cabang aktif (`senopati`, `kemang`, `pik2`) sesuai kontrak `BranchDto` dan default `'senopati'`.
- **Menu Client (`BE-008`)**: `GET /api/v1/menu` mendukung filter `branch_id` (default `'senopati'`), `search`, `category` (`snack`, dll.), `only_available`, dan `is_signature`; `GET /api/v1/menu/{id}` mengembalikan detail dish lengkap termasuk `allergens`, `is_available`, dan `branch_id`.
- **Admin Menu & Stock (`BE-009`)**: Staf terautentikasi dapat `GET/POST /api/v1/admin/menu`, `PUT /api/v1/admin/menu/{id}`, dan `PATCH /api/v1/admin/menu/{id}/stock` (`{ branch_id, is_available }`); perubahan stok di cabang `senopati` tidak memengaruhi status `is_available` di cabang `kemang`/`pik2`.
- **Voucher Client (`BE-010`)**: `GET /api/v1/vouchers` mengembalikan voucher aktif; `POST /api/v1/vouchers/validate` menghitung diskon deterministik untuk tipe `percentage` (dengan cap `max_discount`) dan `fixed` sesuai `branch_id`, `subtotal`, dan `booking_type`.
- **Admin Voucher (`BE-011`)**: Staf dapat `GET/POST /api/v1/admin/vouchers`, `PUT /api/v1/admin/vouchers/{id}`, dan `PATCH /api/v1/admin/vouchers/{id}/toggle` (`{ is_active: boolean }`).

### 2. Edge & Error Path
- Kategori menu tidak valid (mis. `'sides'` alih-alih `'snack'`) ditolak dengan `422 VALIDATION_ERROR`.
- Validasi voucher gagal secara deterministik untuk: kode tidak ditemukan, voucher non-aktif, kedaluwarsa (`valid_until`), kuota habis (`usage_quota`), `subtotal < min_spend`, `branch_id` tidak cocok, atau `applies_to`/`target_guest` tidak sesuai.
- Akses `GET /api/v1/menu/{id}` atau `PUT /api/v1/admin/vouchers/{id}` untuk ID yang tidak ada mengembalikan `404 RESOURCE_NOT_FOUND` dengan `errors: {}`.

### 3. Security & RBAC
- Seluruh endpoint `/api/v1/admin/menu*` dan `/api/v1/admin/vouchers*` menolak guest (`401 UNAUTHORIZED`) dan user ber-role `customer` (`403 FORBIDDEN`) melalui middleware `staff.only`.
- Kolom `category` di migrasi bertipe `varchar(32)` (bukan SQL `ENUM`) dan divalidasi oleh PHP Backed Enum `MenuCategory`.

## Perintah Verifikasi

```bash
cd backend
php artisan test --filter="Branch|Menu|Voucher"
./vendor/bin/pint --test
./vendor/bin/phpstan analyse --configuration=phpstan.neon
```

## Acceptance Criteria

- [ ] `GET /api/v1/branches` dan default `branch_id = 'senopati'` terverifikasi sesuai `DG-1`.
- [ ] Katalog menu client & admin stock toggle beroperasi per cabang (`branch_id`) dan mematuhi 5 slug `MenuCategory` termasuk `'snack'` (`DG-5`).
- [ ] Engine `POST /api/v1/vouchers/validate` teruji akurat untuk seluruh aturan diskon (`percentage`, `max_discount`, `fixed`, `min_spend`, kuota, cabang, dan masa berlaku).
- [ ] Seluruh endpoint `/api/v1/admin/menu*` dan `/api/v1/admin/vouchers*` terisolasi ketat oleh `auth:sanctum` + `staff.only` (`401`/`403`).
- [ ] PHPUnit, Laravel Pint (`--test`), dan PHPStan Level 8 lulus 100%.
