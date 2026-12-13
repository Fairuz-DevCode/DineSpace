# 002 — [BE-0.2] Perbaikan Envelope `errors: {}`, Exception Renderers `401/403/429/500` & Cleanup `config/modules.php`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-0.2` |
| **Fase** | Fase 0 — Fondasi Core, Feature Flags, Kontrak Error & Generator DTO |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | — *(Dapat paralel dengan `BE-0.1` dan `BE-0.3`)* |
| **Dependensi Lintas Bot & Decision Gates** | `Frontend` (`FE-0.4` `api-client.ts` & `FE-1.1` `ApiErrorSchema`: `errors: Record<string, string[]>`) |
| **Referensi** | `backend/app/Modules/Core/Support/ApiResponse.php`, `backend/app/Modules/Core/Exceptions/BaseException.php`, `backend/app/Modules/Core/Enums/ErrorCode.php`, `backend/bootstrap/app.php`, `backend/config/modules.php`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#a-commonschemats-locked) |
| **Pasangan Result** | `docs/result/backend/002-be-api-response-exceptions-hardening.md` |

---

## Tujuan & Konteks Singkat

Menghilangkan ketidaksesuaian kontrak kritis antara backend eksisting dan `ApiErrorSchema` frontend: saat ini `ApiResponse::error()`, `BaseException::render()`, dan `bootstrap/app.php` mengembalikan `'errors' => []` (tersedia sebagai JSON array `[]`, bukan JSON object `{}`), serta `bootstrap/app.php` belum merender exception `401`, `403`, `429`, dan `500` dalam envelope standar. Sekaligus membersihkan entri boilerplate `E2ETestModule` di `config/modules.php`.

## Scope & Non-Scope

### In Scope
- Memastikan key `errors` pada seluruh response error (`ApiResponse::error()`, `BaseException::render()`, dan seluruh renderer di `bootstrap/app.php`) selalu ter-serialize sebagai **JSON object `{}`** ketika kosong (`$errors === [] ? (object) [] : $errors`), dan tetap object map `{ "field": ["msg"] }` ketika berisi validation errors.
- Menambahkan kasus `ErrorCode` domain DineBook di `backend/app/Modules/Core/Enums/ErrorCode.php`: `TOO_MANY_REQUESTS`, `CONFLICT`, `HOLD_EXPIRED`, `PAYMENT_FAILED`, `INVALID_SIGNATURE`, `FEATURE_DISABLED`, `INVALID_STATE_TRANSITION`, `INVALID_OTP`, `INVALID_TICKET`, `ALREADY_CHECKED_IN`.
- Menambahkan exception renderers terstruktur untuk request `api/*` / `expectsJson()` di `backend/bootstrap/app.php`:
  - `Illuminate\Auth\AuthenticationException` → `401` (`UNAUTHORIZED`).
  - `Illuminate\Auth\Access\AuthorizationException` & `Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException` → `403` (`FORBIDDEN`).
  - `Illuminate\Http\Exceptions\ThrottleRequestsException` → `429` (`TOO_MANY_REQUESTS`, mempertahankan header `Retry-After`).
  - `Symfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException` → `405` (`ERROR`).
  - Catch-all `Throwable` → `500` (`INTERNAL_ERROR`, pesan generik aman di non-debug agar tidak membocorkan stack trace / SQL error).
- Menambahkan helper `ConflictException` (`409`) di `app/Modules/Core/Exceptions/` untuk konflik domain (meja bentrok, double check-in).
- Menghapus entry stale `'E2ETestModule'` dari `backend/config/modules.php`.
- Memperbarui/menambah test di `ExceptionHandlingTest.php` untuk memverifikasi literal JSON `"errors":{}` pada setiap status `401/403/404/422/429/500`.

### Out of Scope / Non-Scope
- Refactor `AuthController` (dikerjakan pada [`BE-1.1`](./005-be-auth-refactor-envelope-snake-case-identifier.md)).
- Perubahan modul domain bisnis baru.

## Target File

- **Modify**:
  - `backend/app/Modules/Core/Support/ApiResponse.php`
  - `backend/app/Modules/Core/Exceptions/BaseException.php`
  - `backend/app/Modules/Core/Enums/ErrorCode.php`
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`
  - `backend/tests/Feature/Core/ExceptionHandlingTest.php`
- **Create**:
  - `backend/app/Modules/Core/Exceptions/ConflictException.php`

## Kontrak Data, API & Keamanan

- **Kontrak JSON Error Wajib**:
  ```json
  {
    "status": "error",
    "error_code": "UNAUTHORIZED",
    "message": "Unauthenticated.",
    "errors": {}
  }
  ```
- **Keamanan**:
  - Catch-all `500` wajib menyembunyikan `$e->getMessage()` dan stack trace saat `config('app.debug') === false`, namun tetap melog exception ke channel logging Laravel.
  - Renderer `429` harus menyertakan header `Retry-After` / `X-RateLimit-*` dari exception asli agar klien dapat melakukan backoff.

## Spesifikasi Teknis Detail

1. Pada `ApiResponse::error()` dan `BaseException::render()`, normalisasi payload errors: `'errors' => $errors === [] ? new \stdClass() : $errors`.
2. Tambahkan enum cases baru beserta `message()` default di `App\Modules\Core\Enums\ErrorCode`.
3. Buat `ConflictException extends BaseException` dengan `$statusCode = 409` dan `$errorCode = ErrorCode::CONFLICT->value` (mendukung override custom error code seperti `TABLE_UNAVAILABLE` atau `ALREADY_CHECKED_IN`).
4. Perbarui `bootstrap/app.php` `->withExceptions()` untuk menangani `AuthenticationException` (401), `AuthorizationException`/`AccessDeniedHttpException` (403), `NotFoundHttpException` (404), `LaravelValidationException` (422), `ThrottleRequestsException` (429), dan fallback `Throwable` (500) memakai `ApiResponse::error()`.
5. Hapus `'E2ETestModule'` dari `config/modules.php`.
6. Tambahkan assertion raw JSON string (`assertStringContainsString('"errors":{}', ...)`) di `ExceptionHandlingTest.php` untuk 401, 403, 404, 429, dan 500, serta memastikan test eksisting di seluruh repo tetap lulus.

## Acceptance Criteria

- [ ] Seluruh response error tanpa field errors mengembalikan literal JSON `"errors":{}` (bukan `"errors":[]`).
- [ ] Endpoint unauthenticated (`/api/v1/auth/me` tanpa token) mengembalikan `401` dengan envelope `{ status: "error", error_code: "UNAUTHORIZED", message, errors: {} }`.
- [ ] Error `403`, `404`, `422`, `429`, dan `500` seluruhnya mematuhi `ApiErrorSchema`.
- [ ] `E2ETestModule` tidak ada lagi di `config/modules.php` dan `ModuleGeneration*Test` tetap hijau.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="ExceptionHandlingTest|ApiResponseIntegrationTest|AuthModuleSmokeTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test core & smoke test eksisting lulus 100%, PHPStan Level 8 0 error, Pint 0 diff.
