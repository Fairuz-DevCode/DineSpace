# 009 — [TEST-009] QA Backend Profile, Media S3, Analytics, Seeder & OpenAPI Gate (`BE-020`–`BE-024`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-009` (`009-qa-be-020-024-profile-media-analytics-seeder-gate`) |
| **Domain** | `Testing` (QA Backend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan BE** | [`020-be-profile-dietary-staff-profile.md`](../backend/020-be-profile-dietary-staff-profile.md), [`021-be-media-presigned-s3-upload.md`](../backend/021-be-media-presigned-s3-upload.md), [`022-be-admin-dashboard-analytics.md`](../backend/022-be-admin-dashboard-analytics.md), [`023-be-dinebook-demo-seeder-postv1-guards.md`](../backend/023-be-dinebook-demo-seeder-postv1-guards.md), [`024-be-openapi-dto-parity-security-verify-gate.md`](../backend/024-be-openapi-dto-parity-security-verify-gate.md) |
| **Referensi Plan FE Terkait** | [`027-fe-customer-profile-dietary-policy.md`](../frontend/027-fe-customer-profile-dietary-policy.md), [`028-fe-admin-staff-login-profile.md`](../frontend/028-fe-admin-staff-login-profile.md), [`029-fe-admin-dashboard-analytics.md`](../frontend/029-fe-admin-dashboard-analytics.md) |
| **Standar Acuan** | [`../backend/README.md`](../backend/README.md), [`../README.md`](../README.md) (`DG-1`, `DG-3`, `DG-4`, `DG-5`, `DG-6`) |
| **Target Result** | `docs/result/testing/009-qa-be-020-024-profile-media-analytics-seeder-gate.md` |

---

## Tujuan & Referensi

Memverifikasi batch akhir Backend [`BE-020`](../backend/020-be-profile-dietary-staff-profile.md) s.d. [`BE-024`](../backend/024-be-openapi-dto-parity-security-verify-gate.md): modul `Profile` & `Dietary`, `Media` presigned S3 upload + local fallback, `Analytics` Admin Dashboard (`week_of_month` 1..5 deterministik), `DineBookDemoSeeder` & Post-v1 feature flag guards, serta paritas penuh `shared/openapi.json` → PHP DTO (`make generate-dto`) dan quality gate final Backend.

## Prasyarat / Environment

- Seluruh modul Backend `BE-001`–`BE-024` selesai dan `shared/openapi.json` terbaru tersedia.
- Environment test PHPUnit, Node.js (untuk `make generate-dto`), Laravel Pint, dan PHPStan Level 8 aktif.

## Skenario Uji

### 1. Happy Path
- **Profile & Dietary (`BE-020`)**: `GET/PATCH /api/v1/profile` mendukung partial update (`name`, `whatsapp_number`, `birthday`, `avatar_url`); `GET/PUT /api/v1/profile/dietary` menerima `DietaryTagEnum` `snake_case`; staff profile menampilkan `current_shift` read-only.
- **Media Presign (`BE-021`)**: `POST /api/v1/media/presign` mengembalikan presigned URL/payload valid untuk `avatar` (semua user login) dan `menu_dish`/`floor_plan` (khusus staf), serta mendukung local fallback di dev/test.
- **Admin Analytics (`BE-022`)**: `GET /api/v1/admin/analytics/dashboard` (`?branch_id=&month=YYYY-MM&week_of_month=1..5`) mengembalikan metrik deterministik dengan pemetaan hari kalender tepat (`1=1–7`, `2=8–14`, `3=15–21`, `4=22–28`, `5=29–akhir bulan`).
- **Demo Seeder (`BE-023`)**: Seeder berjalan idempotent membentuk 3 cabang, floor plan SVG, menu 5 kategori (`snack`), voucher, dan akun demo (`customer`/`staff`/`admin`).
- **OpenAPI & DTO Parity (`BE-024`)**: `make generate-dto` menghasilkan PHP readonly DTO tanpa stale files dan lolos `phpstan` Level 8.

### 2. Edge & Error Path
- `PUT /api/v1/profile/dietary` dengan tag di luar `DietaryTagEnum` ditolak (`422`).
- `POST /api/v1/media/presign` dengan MIME type tidak diizinkan (mis. `.exe`, `.php`) atau ukuran file melebihi batas ditolak (`422`).
- `GET /api/v1/admin/analytics/dashboard` dengan `week_of_month=6` atau format `month` salah ditolak (`422`).
- Endpoint Post-v1 (`waitlist`, `shift_crud`, `table_coordinate_crud`) mengembalikan `403`/`404` saat flag default `false`.

### 3. Security & RBAC
- User `customer` ditolak (`403 FORBIDDEN`) saat meminta `POST /api/v1/media/presign` untuk `purpose: 'menu_dish'` atau mengakses `GET /api/v1/admin/analytics/dashboard`.
- User tidak dapat memodifikasi `role` atau `current_shift` melalui `PATCH /api/v1/profile` (mass-assignment protection).

## Perintah Verifikasi

```bash
cd backend
php artisan db:seed --class=DineBookDemoSeeder
php artisan test
./vendor/bin/pint --test
./vendor/bin/phpstan analyse --configuration=phpstan.neon
```

## Acceptance Criteria

- [ ] Endpoint `Profile`, `Dietary`, `Media Presign`, dan `Admin Analytics` (`week_of_month` 1..5) lulus seluruh uji fungsional & RBAC.
- [ ] `DineBookDemoSeeder` berjalan bersih & idempotent, serta Post-v1 feature flag guards (`DG-4`) aktif.
- [ ] Paritas `shared/openapi.json` → `backend/app/DTOs/Generated/*Dto.php` (`DG-6`) terverifikasi 0 drift.
- [ ] Full PHPUnit suite, Laravel Pint (`--test`), dan PHPStan Level 8 lulus 100% tanpa blocker/major.
