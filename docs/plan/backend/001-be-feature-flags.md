# 001 — [BE-001] Feature Flag Level 1 & Endpoint `GET /api/v1/config`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-001` (`001-be-feature-flags`) |
| **Domain** | `Backend` (Laravel · PHP) |
| **Status** | **Done** |
| **Owner Bot** | `Backend` *(Handoff kontrak ke `Frontend`; handoff hasil ke `Docs`)* |
| **Decision Gates Terkait** | **`DG-3` [Locked — Opsi A]** (plug-in `whatsapp_otp`), **`DG-4` [Locked]** (gating fitur Post-v1: `waitlist`, `shift_crud`, `table_coordinate_crud`) |
| **Referensi** | [`./README.md`](./README.md), [`../README.md`](../README.md), [`../references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | [`../../result/backend/001-be-feature-flags.md`](../../result/backend/001-be-feature-flags.md) |

---

## Tujuan & Konteks Singkat

Menyediakan mekanisme **Feature Flag Level 1** berbasis file konfigurasi (`backend/config/features.php`) dan variabel environment (`.env.example`) dengan default aman `false`, dilengkapi service `App\Support\FeatureFlag`, global helper `featureEnabled()`, serta endpoint publik `GET /api/v1/config` ber-envelope `ApiResponse::success()` agar fitur bertahap/Post-v1 (`whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud`) dapat dikontrol secara terpusat oleh Backend dan dibaca oleh Frontend.

## Scope & Non-Scope

### In Scope
- File konfigurasi `backend/config/features.php` dengan 4 flag default `false` (`whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud`).
- Penambahan 4 key `FEATURE_*=false` ke `backend/.env.example`.
- Service `App\Support\FeatureFlag` (`enabled`, `all`) dan global helper `featureEnabled(string $key): bool` terdaftar di `backend/composer.json` autoload `files`.
- Endpoint publik `GET /api/v1/config` (`ConfigController` + registrasi di `backend/routes/api.php`) dengan middleware `throttle:api` (tanpa `auth:sanctum`) memakai `ApiResponse::success()` dan `snake_case`.
- Unit test `FeatureFlagTest` dan feature test `ConfigEndpointTest`.

### Out of Scope / Non-Scope
- Migrasi database atau penyimpanan feature flag dinamis di DB/Redis (Level 1 murni berbasis config/env).
- Endpoint CRUD admin untuk mengubah feature flag saat runtime.
- Implementasi fitur bisnis di balik masing-masing flag (`whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud`).

## Target File

- **Create**:
  - `backend/config/features.php`
  - `backend/app/Support/FeatureFlag.php`
  - `backend/app/Support/helpers.php`
  - `backend/app/Http/Controllers/Api/V1/ConfigController.php`
  - `backend/tests/Unit/Support/FeatureFlagTest.php`
  - `backend/tests/Feature/ConfigEndpointTest.php`
- **Modify**:
  - `backend/.env.example`
  - `backend/composer.json`
  - `backend/routes/api.php`

## Kontrak API & Variabel Environment

### Kontrak Endpoint `GET /api/v1/config`
- **Method & Path**: `GET /api/v1/config` (publik, tanpa `auth:sanctum`, `throttle:api`).
- **Response `200 OK`**:
  ```json
  {
    "status": "success",
    "message": "Configuration retrieved successfully",
    "data": {
      "features": {
        "whatsapp_otp": false,
        "waitlist": false,
        "shift_crud": false,
        "table_coordinate_crud": false
      }
    }
  }
  ```
- **Error Codes**: `429 Too Many Requests`, `405 Method Not Allowed`, `500 Internal Server Error`.

### Variabel Environment Baru (`backend/.env.example`)
- `FEATURE_WHATSAPP_OTP=false`
- `FEATURE_WAITLIST=false`
- `FEATURE_SHIFT_CRUD=false`
- `FEATURE_TABLE_COORDINATE_CRUD=false`

## Acceptance Criteria

- [x] `backend/config/features.php` menyediakan 4 flag default `false`: `whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud`.
- [x] `backend/.env.example` memuat `FEATURE_WHATSAPP_OTP`, `FEATURE_WAITLIST`, `FEATURE_SHIFT_CRUD`, `FEATURE_TABLE_COORDINATE_CRUD` dengan default `false` (tanpa secret).
- [x] `App\Support\FeatureFlag` (`enabled` & `all`) dan helper global `featureEnabled(string $key): bool` terdaftar di `composer.json` autoload `files`.
- [x] `GET /api/v1/config` dapat diakses publik (tanpa `auth:sanctum`, dengan `throttle:api`) dan mengembalikan envelope `ApiResponse::success()` dalam `snake_case`.
- [x] Unit test (`FeatureFlagTest`), feature test (`ConfigEndpointTest`), non-DB regression (`ApiResponseTest`, `BaseRouteTest`), Pint (`vendor/bin/pint --test`), dan PHPStan/Larastan level 8 (`vendor/bin/phpstan analyse`) lulus penuh (bukti lengkap di [`../../result/backend/001-be-feature-flags.md`](../../result/backend/001-be-feature-flags.md)).
