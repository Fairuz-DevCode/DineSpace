# 001 — [BE-001] Feature Flag Level 1 & Endpoint `GET /api/v1/config`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-001` (`001-be-feature-flags`) |
| **Domain** | `backend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Backend` |
| **Pasangan Plan** | [`../../plan/backend/001-be-feature-flags.md`](../../plan/backend/001-be-feature-flags.md) |
| **Branch** | `Fairuz-DevCode/feat-backend-feature-flag` |
| **Commit** | `b1ab6ba7a4f342856174a9fb8297a0c575f598db` (`b1ab6ba`) |
| **Migrasi DB** | Tidak ada |

---

## 1. Ringkasan Perubahan

Implementasi **Feature Flag Level 1** berbasis konfigurasi Laravel & environment variable dengan nilai default aman (`false`) serta eksposur read-only publik melalui `GET /api/v1/config`:

1. Membuat `backend/config/features.php` dengan 4 flag default `false`: `whatsapp_otp`, `waitlist`, `shift_crud`, dan `table_coordinate_crud`.
2. Menambahkan `FEATURE_WHATSAPP_OTP`, `FEATURE_WAITLIST`, `FEATURE_SHIFT_CRUD`, dan `FEATURE_TABLE_COORDINATE_CRUD` (`=false`) ke `backend/.env.example`.
3. Menambahkan service `App\Support\FeatureFlag` (`enabled` & `all`) dan global helper `featureEnabled(string $key): bool` yang terdaftar di `backend/composer.json` autoload `files`.
4. Menambahkan endpoint publik `GET /api/v1/config` (`ConfigController`) memakai envelope `ApiResponse::success()` dan konvensi `snake_case`.
5. Menambahkan unit test `FeatureFlagTest` dan feature test `ConfigEndpointTest`.

- **Migrasi DB**: Tidak ada.
- **Deviasi terhadap rencana**: Tidak ada.

---

## 2. Daftar File yang Ditambah / Diubah / Dihapus

### Ditambah (6 file)
- `backend/config/features.php`
- `backend/app/Support/FeatureFlag.php`
- `backend/app/Support/helpers.php`
- `backend/app/Http/Controllers/Api/V1/ConfigController.php`
- `backend/tests/Unit/Support/FeatureFlagTest.php`
- `backend/tests/Feature/ConfigEndpointTest.php`

### Diubah (3 file)
- `backend/.env.example`
- `backend/composer.json`
- `backend/routes/api.php`

### Dihapus
- Tidak ada.

---

## 3. Kontrak API Baru & Variabel Environment

### 3.1 Kontrak API `GET /api/v1/config`
- **Method & Path**: `GET /api/v1/config`
- **Akses & Middleware**: Publik (tanpa `auth:sanctum`), menggunakan `throttle:api`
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

### 3.2 Variabel Environment Baru (`backend/.env.example`)
Seluruh key baru berupa boolean non-sensitif dengan default aman `false`:

```dotenv
FEATURE_WHATSAPP_OTP=false
FEATURE_WAITLIST=false
FEATURE_SHIFT_CRUD=false
FEATURE_TABLE_COORDINATE_CRUD=false
```

---

## 4. Hasil Verifikasi & Gate Lulus

| Gate / Pengujian | Perintah / Cakupan | Hasil | Catatan |
| :--- | :--- | :--- | :--- |
| **PHPUnit (Feature Flag & Config)** | `FeatureFlagTest` + `ConfigEndpointTest` | **OK** | `8 tests, 53 assertions` |
| **PHPUnit (Non-DB Regression)** | `ApiResponseTest` + `BaseRouteTest` | **PASS** | `19 tests, 93 assertions, 1 skipped` (pre-existing). Full suite DB test tidak dapat berjalan di host PHP `8.5.4` karena tidak ada ekstensi `pdo_sqlite`. |
| **Code Style (Pint)** | `vendor/bin/pint --test` | **PASS** | `262 files` |
| **Static Analysis (PHPStan/Larastan L8)** | `vendor/bin/phpstan analyse` | **PASS** | `159/159 [OK] No errors` |

---

## 5. Catatan Handoff & Follow-Up Lintas Bot

1. **Verifikasi Full DB Suite (`Backend` / `Testing` / CI)**:
   - Jalankan full suite PHPUnit berbasis database pada environment Docker/CI yang sudah memiliki ekstensi driver DB (`pdo_sqlite` / MySQL) saat integrasi branch `Fairuz-DevCode/feat-backend-feature-flag`.
2. **Integrasi Kontrak ke Frontend (`Frontend`)**:
   - Endpoint `GET /api/v1/config` telah disinkronkan ke:
     - Matriks Kontrak API [`../../plan/README.md`](../../plan/README.md#6-matriks-kontrak-api-final-apiv1-locked)
     - Skema Zod `FeatureFlagsSchema`, `AppConfigDataSchema`, & `AppConfigResponseSchema` (`[EXISTING BE]`) di [`../../plan/references/frontend-dto-schemas.md`](../../plan/references/frontend-dto-schemas.md#a-commonschemats-locked)
     - Rencana task [`../../plan/frontend/005-fe-dto-common-auth.md`](../../plan/frontend/005-fe-dto-common-auth.md), [`../../plan/frontend/008-fe-openapi-sync-api-v1.md`](../../plan/frontend/008-fe-openapi-sync-api-v1.md), dan [`../../plan/frontend/009-fe-mock-fixtures-zustand-stores.md`](../../plan/frontend/009-fe-mock-fixtures-zustand-stores.md)
   - Bot `Frontend` dapat mengonsumsi `GET /api/v1/config` untuk gating fitur bertahap (`whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud`) sesuai kebutuhan UI.
