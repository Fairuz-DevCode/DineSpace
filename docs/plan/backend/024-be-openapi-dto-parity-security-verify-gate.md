# 024 — [BE-6.2] Sinkronisasi `make generate-dto`, Audit Security/Concurrency & Quality Gate Final (`test`/`phpstan`/`pint`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-6.2` |
| **Fase** | Fase 6 — Seeder Realistis, Sinkronisasi OpenAPI/DTO & Quality Gate Final |
| **Owner Bot** | `Backend` *(Handoff siap live API ke `Frontend`, `Testing`, & laporan final ke `Docs`)* |
| **Dependensi Task** | [`003-be-upgrade-php-dto-generator.md`](./003-be-upgrade-php-dto-generator.md) (`BE-0.3`), [`020-be-profile-dietary-staff-profile.md`](./020-be-profile-dietary-staff-profile.md) (`BE-5.3`), [`021-be-media-presigned-s3-upload.md`](./021-be-media-presigned-s3-upload.md) (`BE-5.4`), [`022-be-admin-dashboard-analytics.md`](./022-be-admin-dashboard-analytics.md) (`BE-5.5`), [`023-be-dinebook-demo-seeder-postv1-guards.md`](./023-be-dinebook-demo-seeder-postv1-guards.md) (`BE-6.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-6` [Locked]** (`make generate-dto` penuh terhadap `shared/openapi.json` hasil `FE-1.4`), `Frontend` (switch `VITE_USE_MOCK=false`), `Testing` (`E2E-1..5`), `Docs` |
| **Referensi** | `Makefile`, `shared/openapi.json`, `scripts/generate-php-dto.mjs`, `backend/app/DTOs/Generated/`, `backend/phpstan.neon`, [`docs/PRD.md`](../../PRD.md#54-quality-verification-and-e2e-testing-gates) |
| **Pasangan Result** | `docs/result/backend/024-be-openapi-dto-parity-security-verify-gate.md` |

---

## Tujuan & Konteks Singkat

Menjalankan sinkronisasi akhir kontrak OpenAPI ↔ PHP DTO (`make generate-dto`), melaksanakan audit menyeluruh terhadap keamanan, concurrency, dan envelope kontrak di seluruh 12 domain `/api/v1/*`, serta memastikan seluruh gerbang kualitas backend (**PHPUnit full suite**, **PHPStan/Larastan Level 8**, dan **Laravel Pint**) lulus **100% hijau** sebelum menyerahkan backend siap-integrasi ke `Frontend` dan `Testing`.

## Scope & Non-Scope

### In Scope
- Eksekusi `node scripts/generate-php-dto.mjs` (atau `make generate-dto` bila `shared/openapi.json` dari `FE-1.4` sudah di-merge) dan verifikasi bahwa:
  - Seluruh DTO baru di `backend/app/DTOs/Generated/` valid sintaks PHP 8.3 dan lolos **Larastan Level 8**.
  - File placeholder lama (`CreateReservationDto.php`, `ReservationDto.php`) sudah bersih terhapus oleh stale cleanup (`DG-6`).
- Penambahan end-to-end Backend API integration & security regression test suite (`DineBookEndToEndApiContractTest`):
  1. Alur penuh **Guest Pre-order + Voucher `DINE15` + Hold 15m + Create Reservation + Midtrans Charge + Webhook Settlement → E-Ticket Lookup → QR Check-in → Seated → Completed**.
  2. Alur **Table Deposit Rp 50.000 + Hold Expiry Auto-Release** (`booking:release-expired-holds`) + pencegahan double-booking (`409`).
  3. Alur **Guest Self-Service** dengan `X-Guest-Access-Token`: `cancel-preview` (H-24 vs <H-24), `reschedule` (1/1 sukses, 2/1 ditolak), IDOR cross-guest ditolak `403`.
  4. Alur **Security Matrix**: `customer` ditolak `403` pada seluruh `/api/v1/admin/*` dan pada `POST /api/v1/reservations` dengan `source=walk_in`; webhook tanpa `auth:sanctum` lolos dengan signature valid & ditolak `403` dengan signature palsu; semua status error (`401/403/404/422/429/500`) mengembalikan literal JSON `"errors":{}` (atau map field errors pada 422).
  5. Verifikasi `SwaggerDocumentationTest` & `ApiPerformanceTest` eksisting tetap lulus.
- Eksekusi penuh quality gates: `make test`, `make phpstan`, `make pint --test` (dan `php artisan route:list --path=api/v1` audit).
- Penyusunan catatan handoff resmi ke `Frontend` (daftar seluruh endpoint live `/api/v1/*`, header `X-Guest-Access-Token`, konfigurasi `.env` untuk switch `VITE_USE_MOCK=false`), `Testing` (akun demo, cara simulasi Midtrans webhook & Mailpit OTP di Playwright), dan `Docs`.

### Out of Scope / Non-Scope
- Eksekusi Playwright browser E2E (wewenang bot `Testing`).
- Provisioning AWS EC2 / Nginx produksi (wewenang bot `Deploy`).

## Target File

- **Create**:
  - `backend/tests/Feature/Integration/DineBookEndToEndApiContractTest.php`
- **Modify / Generated**:
  - `backend/app/DTOs/Generated/*.php` *(regenerated bersih dari `shared/openapi.json`)*
  - `backend/app/Swagger/OpenApi.php` *(sinkronisasi metadata OpenAPI v1 bila diperlukan)*

## Kontrak Data, API & Keamanan

- **Daftar Checklist Audit Akhir**:
  - [ ] Tidak ada endpoint `/api/v1/*` yang membocorkan stack trace / SQL error di non-debug.
  - [ ] Tidak ada lazy-loading violation (`Model::preventLazyLoading()`).
  - [ ] Tidak ada key JSON camelCase pada `AuthUser` maupun modul domain baru (`snake_case` 100%).
  - [ ] Tidak ada `"errors":[]` pada response error mana pun.
  - [ ] Seluruh route Post-v1 (`DG-4`) tidak terekspos saat feature flag bernilai `false`.

## Spesifikasi Teknis Detail

1. Sinkronkan `backend/app/DTOs/Generated/` via `node scripts/generate-php-dto.mjs` dan pastikan 0 error pada `vendor/bin/phpstan analyse`.
2. Tulis `DineBookEndToEndApiContractTest` yang menjalankan 4 skenario integrasi lintas-modul lengkap menggunakan `DineBookSeeder`, `FakeMidtransGateway`, dan `Mail::fake()`.
3. Audit output `php artisan route:list --path=api/v1` terhadap tabel Matriks Kontrak API `/api/v1/*` di `docs/plan/README.md` untuk memastikan 100% endpoint terdaftar dengan method, prefix, middleware, dan rate limiter yang tepat.
4. Jalankan gerbang penuh `make test && make phpstan && cd backend && vendor/bin/pint --test`.

## Acceptance Criteria

- [ ] `make test` lulus 100% (seluruh unit, feature, dan integration tests hijau tanpa skipped failure).
- [ ] `make phpstan` lulus 0 errors pada Level 8 termasuk seluruh file di `app/DTOs/Generated/`.
- [ ] `vendor/bin/pint --test` lulus 0 style violations.
- [ ] 100% endpoint pada Matriks Kontrak API `/api/v1/*` terverifikasi aktif dan siap disambungkan oleh `Frontend` (`VITE_USE_MOCK=false`) serta diuji E2E oleh `Testing`.

## Verifikasi & Gate Lulus

```bash
node scripts/generate-php-dto.mjs && cd backend && php artisan route:list --path=api/v1 && php artisan test && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus Akhir Backend**: Seluruh test suite, Larastan Level 8, Laravel Pint, dan parity kontrak OpenAPI `/api/v1/*` lulus 100% hijau; handoff resmi siap dikirim ke `Frontend`, `Testing`, dan `Docs`.
