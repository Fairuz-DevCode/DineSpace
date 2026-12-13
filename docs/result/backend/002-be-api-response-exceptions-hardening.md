# 002 — [BE-0.2] Perbaikan Envelope `errors: {}`, Exception Renderers `401/403/429/500` & Cleanup `config/modules.php`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-0.2` (`002-be-api-response-exceptions-hardening`) |
| **Domain** | `backend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Backend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/backend/002-be-api-response-exceptions-hardening.md`](../../plan/backend/002-be-api-response-exceptions-hardening.md) |
| **Branch** | `Fairuz-DevCode/feat-backend-plans-002` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/ningyo` |
| **Base Commit** | `d0e392f` |
| **Commit** | `872f05d7b3cacfb3e22d7b3edb9c7cd958bbe423` (`872f05d`) — `feat(backend): harden API error envelope, exception renderers, and modules config (BE-0.2)` |
| **Migrasi DB** | Tidak ada |

---

## 1. Ringkasan Perubahan

Hardening standar error envelope API, global exception renderers Laravel untuk `/api/*`, penambahan domain `ErrorCode`, serta pembersihan konfigurasi stale `config/modules.php`:

1. Menormalisasi payload `errors` pada `ApiResponse::error()` dan `BaseException::render()` menjadi `new \stdClass` ketika array kosong, sehingga JSON selalu mengembalikan literal `"errors":{}` (kompatibel penuh dengan `ApiErrorSchema` frontend) dan tetap object map `{ "field": ["msg"] }` untuk validation errors.
2. Menambahkan dukungan parameter opsional `$headers` pada `ApiResponse::error()` agar header rate-limit (`Retry-After`, `X-RateLimit-*`) dan `Allow` (`405`) dapat diteruskan.
3. Menambahkan 10 `ErrorCode` domain DineBook pada `backend/app/Modules/Core/Enums/ErrorCode.php`: `TOO_MANY_REQUESTS`, `CONFLICT`, `HOLD_EXPIRED`, `PAYMENT_FAILED`, `INVALID_SIGNATURE`, `FEATURE_DISABLED`, `INVALID_STATE_TRANSITION`, `INVALID_OTP`, `INVALID_TICKET`, `ALREADY_CHECKED_IN`.
4. Menambahkan `ConflictException` (HTTP `409`) dengan dukungan override `error_code` (enum `ErrorCode` atau string custom seperti `TABLE_UNAVAILABLE` / `ALREADY_CHECKED_IN`).
5. Melengkapi exception renderers di `backend/bootstrap/app.php` untuk request `api/*` / `expectsJson()`:
   - `AuthenticationException` → `401` (`UNAUTHORIZED`)
   - `AuthorizationException` & `AccessDeniedHttpException` → `403` (`FORBIDDEN`)
   - `ModelNotFoundException` / `NotFoundHttpException` → `404` (`RESOURCE_NOT_FOUND`)
   - `MethodNotAllowedHttpException` → `405` (`ERROR`, preserve headers)
   - `LaravelValidationException` → `422` (`VALIDATION_ERROR`, object map field errors)
   - `ThrottleRequestsException` → `429` (`TOO_MANY_REQUESTS`, preserve `Retry-After` & `X-RateLimit-*`)
   - Catch-all `Throwable` → `500` (`INTERNAL_ERROR`, menyembunyikan detail exception saat `config('app.debug') === false`, tetap tercatat ke log Laravel)
6. Menghapus entry stale `'E2ETestModule'` dari `backend/config/modules.php` serta memperbaiki `ModuleGenerationE2ETest::setUp()/tearDown()` agar ikut mem-backup dan me-restore `config/modules.php` sehingga tidak mengotori config saat test berjalan.

- **Migrasi DB**: Tidak ada.
- **Deviasi / Penyesuaian terhadap rencana**:
  - Turut memodifikasi `backend/tests/Feature/Modules/ModuleGenerationE2ETest.php` untuk mem-backup dan me-restore `config/modules.php` agar pembersihan `'E2ETestModule'` tidak terulang saat test suite berjalan.
  - Menambahkan parameter opsional `$headers` pada `ApiResponse::error()` agar header `Retry-After`, `X-RateLimit-*`, dan `Allow` diteruskan dengan bersih.

---

## 2. Daftar File yang Ditambah / Diubah / Dihapus

### Ditambah (1 file)
- `backend/app/Modules/Core/Exceptions/ConflictException.php`

### Diubah (7 file)
- `backend/app/Modules/Core/Enums/ErrorCode.php`
- `backend/app/Modules/Core/Exceptions/BaseException.php`
- `backend/app/Modules/Core/Support/ApiResponse.php`
- `backend/bootstrap/app.php`
- `backend/config/modules.php`
- `backend/tests/Feature/Core/ExceptionHandlingTest.php`
- `backend/tests/Feature/Modules/ModuleGenerationE2ETest.php`

### Dihapus
- Tidak ada.

---

## 3. Perubahan Kontrak API, DTO, Migrasi & Environment

### 3.1 Standard Error Envelope (`ApiErrorSchema`)
Semua error HTTP (`400`, `401`, `403`, `404`, `405`, `409`, `422`, `429`, `500`) di `/api/*` kini konsisten mengembalikan format:

```json
{
  "status": "error",
  "error_code": "UNAUTHORIZED | FORBIDDEN | RESOURCE_NOT_FOUND | VALIDATION_ERROR | TOO_MANY_REQUESTS | CONFLICT | INTERNAL_ERROR | ...",
  "message": "Human-readable error message",
  "errors": {}
}
```

- `errors` selalu berupa JSON object `{}` saat kosong, dan `{ "<field>": ["..."] }` untuk `422 VALIDATION_ERROR`.
- `429 TOO_MANY_REQUESTS` mempertahankan header `Retry-After`, `X-RateLimit-Limit`, dan `X-RateLimit-Remaining`.
- `405 ERROR` mempertahankan header `Allow`.
- `500 INTERNAL_ERROR` selalu mengembalikan pesan generik `"Internal server error"` saat `APP_DEBUG=false` tanpa membocorkan detail exception.

### 3.2 Migrasi DB & Variabel Environment
- **Migrasi DB**: Tidak ada.
- **Variabel Environment**: Tidak ada penambahan/perubahan variabel `.env`.

---

## 4. Hasil Verifikasi & Gate Lulus

> **Catatan Lingkungan PHP**: Host menjalankan PHP `8.5.4` yang hanya memiliki driver `pdo_mysql` (tanpa `pdo_sqlite`), sementara `backend/tests/CreatesApplication.php` mengunci koneksi test ke `sqlite :memory:`. Seluruh test berbasis database dijalankan menggunakan container resmi `php:8.4-cli-alpine` (selaras dengan `backend/.docker/Dockerfile` PHP 8.4 dan sudah menyertakan `pdo_sqlite`), sedangkan unit test non-DB, Pint, dan PHPStan dijalankan langsung di host.

| Gate / Pengujian | Lingkungan | Perintah | Hasil |
| :--- | :--- | :--- | :--- |
| **PHPUnit Targeted Task 002** | Docker `php:8.4-cli-alpine` (`pdo_sqlite`) | `vendor/bin/phpunit --filter="ExceptionHandlingTest\|ApiResponseIntegrationTest\|AuthModuleSmokeTest\|BaseExceptionTest\|ApiResponseTest\|ModuleGeneration"` | **PASS** — 62 tests, 277 assertions |
| **PHPUnit Full Suite** (Unit + Feature + Integration) | Docker `php:8.4-cli-alpine` (`pdo_sqlite`) | `docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd)/backend:/app" -w /app php:8.4-cli-alpine vendor/bin/phpunit` | **PASS** — 319 tests, 1,138 assertions, 0 failures, 4 pre-existing skipped |
| **PHPUnit Non-DB Unit Tests** | Host PHP `8.5.4` | `vendor/bin/phpunit` pada 9 file unit test Core & Auth non-DB | **PASS** — 43 tests, 156 assertions |
| **Static Analysis (PHPStan / Larastan Level 8)** | Host PHP `8.5.4` | `cd backend && vendor/bin/phpstan analyse` | **PASS** — `[OK] No errors` (161 files) |
| **Code Style (Laravel Pint)** | Host PHP `8.5.4` | `cd backend && vendor/bin/pint --test` | **PASS** — 265 files, 0 diff |

---

## 5. Catatan Handoff & Follow-Up Lintas Bot

1. **Keselarasan Kontrak `Frontend`**:
   - Seluruh error HTTP (`/api/*`) telah mengembalikan literal `"errors":{}` sesuai `ApiErrorSchema` pada [`../../plan/references/frontend-dto-schemas.md`](../../plan/references/frontend-dto-schemas.md#a-commonschemats-locked) dan `api-client.ts` ([`../frontend/004-fe-api-client-formatters-hooks.md`](../frontend/004-fe-api-client-formatters-hooks.md)).
   - Perhatikan bahwa `error_code` untuk HTTP `429` pada `ErrorCode.php` dan renderer `bootstrap/app.php` menggunakan nilai **`TOO_MANY_REQUESTS`** sesuai spesifikasi Task `002`.
2. **Task Backend Berikutnya**:
   - Prasyarat `BE-0.2` untuk [`004` (`BE-0.4`)](./004-be-rbac-roles-portal-isolation-middleware.md) dan [`005` (`BE-1.1`)](./005-be-auth-refactor-envelope-snake-case-identifier.md) telah terpenuhi (keduanya sudah selesai di branch yang sama), dan siap dipakai modul domain Fase 2–5 (`BE-2.1` s.d. `BE-5.5`).
3. **Verifikasi QA (`Testing`)**:
   - Pengujian integrasi error envelope `401/403/404/405/409/422/429/500` dan header rate-limit siap diverifikasi pada branch `Fairuz-DevCode/feat-backend-plans-002`.
