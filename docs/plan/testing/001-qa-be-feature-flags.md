# 001 — [TEST-001] QA Feature Flag Level 1 & Endpoint `GET /api/v1/config`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-001` *(alias historis: `QA-001` · `001-qa-be-feature-flags`)* |
| **Domain** | `Testing` (QA Backend) |
| **Status** | **Done** *(Verdict: `PASS WITH NOTES`)* |
| **Owner Bot** | `Testing` *(Handoff laporan hasil ke `Docs`; tindak lanjut temuan ke `Backend`)* |
| **Dependensi** | [`../backend/001-be-feature-flags.md`](../backend/001-be-feature-flags.md) · [`../../result/backend/001-be-feature-flags.md`](../../result/backend/001-be-feature-flags.md) |
| **Target Branch / Commit** | `Fairuz-DevCode/feat-backend-feature-flag` (`b1ab6ba`) |
| **Referensi** | [`../README.md`](../README.md), [`../backend/README.md`](../backend/README.md), [`../../result/README.md`](../../result/README.md) |
| **Pasangan Result** | [`../../result/testing/001-qa-be-feature-flags.md`](../../result/testing/001-qa-be-feature-flags.md) |

---

## Tujuan & Konteks Singkat

Melakukan verifikasi QA independen terhadap implementasi **Feature Flag Level 1** dan endpoint publik read-only `GET /api/v1/config` pada task [`BE-001`](../backend/001-be-feature-flags.md) (branch `Fairuz-DevCode/feat-backend-feature-flag`, commit `b1ab6ba`). Fokus QA adalah memastikan kontrak respons `ApiResponse`, perilaku middleware publik dan rate limit, keamanan terhadap kebocoran konfigurasi/stack trace, penanganan edge case HTTP dan environment variable, serta kelulusan gate pengujian dan analisis statis backend.

## Owner Bot & Dependensi

- **Owner Bot**: `Testing`
- **Dependensi Utama**: Implementasi [`BE-001` — Feature Flag Level 1 & Endpoint `GET /api/v1/config`](../backend/001-be-feature-flags.md) ([hasil eksekusi](../../result/backend/001-be-feature-flags.md))
- **Standar Acuan**: Kontrak API & Global Exception Handling di [`../backend/README.md`](../backend/README.md#22-global-exception-handling-backendbootstrapappphp--errorcodephp)

## Scope & Non-Scope QA

### In Scope
- Verifikasi route, method (`GET|HEAD`), akses publik (tanpa `auth:sanctum`), serta middleware `api` dan `ThrottleRequests:api` (120 req/menit) pada `GET /api/v1/config`.
- Validasi payload `200 OK` (envelope `ApiResponse`, 4 key flag boolean murni default `false`, tanpa kebocoran config sensitif).
- Runtime probe edge case:
  - Akses sebagai guest, Bearer token invalid, dan user terautentikasi.
  - HTTP method tidak diizinkan (`POST`, `PUT`, `PATCH`, `DELETE`) untuk respons `405` dan header `Allow`.
  - Rate limit `ThrottleRequests:api` pada request ke-121 (`429` + `Retry-After`).
  - Penanganan exception saat `APP_DEBUG=false` (`500` tanpa stack trace).
  - Evaluasi parsing nilai environment variable standar (`true`, `false`, `1`, `0`, `""`, unset) dan input non-standar.
- Eksekusi automated test (`FeatureFlagTest`, `ConfigEndpointTest`), code style (`Laravel Pint`), static analysis (`PHPStan` Level 8), serta pengecekan ketersediaan full DB test suite di environment host.

### Out of Scope / Non-Scope
- Modifikasi kode aplikasi backend atau perbaikan langsung terhadap temuan (perbaikan menjadi tindak lanjut bot `Backend`).
- Pengujian fitur bisnis di balik masing-masing feature flag (`whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud`).
- Pengujian E2E browser/frontend (ditangani pada fase pengujian integrasi & E2E terpisah).

## Acceptance Criteria

- [x] `GET|HEAD api/v1/config` terverifikasi publik (tanpa `auth:sanctum`) dengan middleware `api` dan `ThrottleRequests:api` (120 req/menit).
- [x] Payload `200 OK` cocok persis dengan kontrak `ApiResponse` berisi 4 flag boolean murni (`whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud` default `false`) tanpa kebocoran config sensitif.
- [x] Seluruh skenario runtime probe edge case (guest, Bearer token invalid, user terautentikasi, method non-GET `405`, rate limit ke-121 `429`, `500` saat `APP_DEBUG=false`, dan nilai env standar) teruji dan terdokumentasi.
- [x] Gate PHPUnit (`FeatureFlagTest` & `ConfigEndpointTest`), Laravel Pint (`--test`), dan PHPStan Level 8 (`phpstan.neon`) dieksekusi dengan bukti hasil nyata.
- [x] Seluruh temuan QA (blocker, major, minor) beserta klasifikasi dan rekomendasi tindak lanjut dicatat lengkap di pasangan laporan hasil [`../../result/testing/001-qa-be-feature-flags.md`](../../result/testing/001-qa-be-feature-flags.md).
