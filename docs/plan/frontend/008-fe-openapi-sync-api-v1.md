# 008 — [FE-1.4] Registrasi Endpoint `/api/v1/*` di `generate-openapi.ts` & Sinkronisasi `shared/openapi.json`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-1.4` |
| **Fase** | Fase 1 — Kontrak DTO (Zod + OpenAPI), Mock Fixtures & Zustand Stores |
| **Owner Bot** | `Frontend` *(Handoff kontrak OpenAPI & catatan `DG-6` ke `Backend`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`007-fe-dto-reservation-payment-profile-analytics.md`](./007-fe-dto-reservation-payment-profile-analytics.md) (`FE-1.3`) |
| **Dependensi Lintas Bot & Decision Gates** | **`Backend`** (sinkronisasi `shared/openapi.json` & [`backend/README.md`](../backend/README.md)), **`DG-3` [Locked — Opsi A]** (endpoint OTP 6-digit penuh), **`DG-6` [Locked — Opsi A]** (upgrade penuh `scripts/generate-php-dto.mjs` & named schemas) |
| **Referensi** | `frontend/scripts/generate-openapi.ts`, `shared/openapi.json`, `scripts/generate-php-dto.mjs`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/008-fe-openapi-sync-api-v1.md` |

---

## Tujuan & Konteks Singkat

Mendaftarkan seluruh skema DTO dari `frontend/src/schemas/` dan seluruh kontrak endpoint `/api/v1/*` ke `OpenAPIRegistry` pada `frontend/scripts/generate-openapi.ts`, lalu menghasilkan `shared/openapi.json` (OpenAPI 3.0.3) sebagai kontrak resmi antar bot `Frontend` dan `Backend`.

## Scope & Non-Scope

### In Scope
- Pembaruan `frontend/scripts/generate-openapi.ts` untuk mendaftarkan seluruh skema & path `/api/v1/*` (menggantikan placeholder `/api/reservations`).
- Eksekusi `npm run openapi:generate` dan verifikasi validitas struktur OpenAPI 3.0.3 pada `shared/openapi.json`.
- Penyusunan catatan handoff untuk `Backend` mengenai kontrak baru serta temuan limitasi `scripts/generate-php-dto.mjs` (`DG-6`).

### Out of Scope / Non-Scope
- Mengubah `scripts/generate-php-dto.mjs` atau file apa pun di dalam `backend/` (wewenang bot `Backend` sesuai `DG-6`).
- Implementasi mock data & Zustand stores (dikerjakan pada [`FE-1.5`](./009-fe-mock-fixtures-zustand-stores.md)).

## Target File

- **Modify**:
  - `frontend/scripts/generate-openapi.ts`
  - `shared/openapi.json` *(generated)*

## Kontrak Data, API & Desain

- **Endpoint API Terdaftar di OpenAPI 3.0.3**: Seluruh 13 kelompok domain pada [Matriks Kontrak API Final `/api/v1/*` (Locked)](../README.md#6-matriks-kontrak-api-final-apiv1-locked) — termasuk `GET /api/v1/config` (`[EXISTING BE]`, publik tanpa `auth:sanctum`, `throttle:api`, memakai `AppConfigResponseSchema` / `FeatureFlagsSchema`), `POST /api/v1/payments/midtrans/webhook`, `PUT /api/v1/admin/menu/{id}`, `PUT /api/v1/admin/vouchers/{id}`, `PATCH /api/v1/admin/vouchers/{id}/toggle` (`{ is_active: boolean }`), verifikasi `contact`/`guest_access_token`, dan 3 endpoint OTP (`DG-3` Locked — Opsi A).
- **Skema DTO Terkait**: Seluruh 10 file skema di [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#32-lokasi-10-file-dto-frontendsrcschemas) termasuk seluruh **named nested schemas** (`FeatureFlags`, `AppConfigData`, `AppConfigResponse`, `ReservationTable`, `ReservationGuest`, `ReservationPricing`, `RevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, `TopPreorderedItem`, `PaginationMeta`, `PaginationLinks`).
- **Decision Gates**: **`DG-3` [Locked — Opsi A]**, **`DG-6` [Locked — Opsi A]** (handoff `shared/openapi.json` ke `Backend` agar menjalankan upgrade `scripts/generate-php-dto.mjs` & `make generate-dto` sesuai [`backend/README.md`](../backend/README.md#4-upgrade-wajib-scriptsgenerate-php-dtomjs-dg-6-locked--opsi-a)).

## Spesifikasi Teknis Detail

1. Daftarkan seluruh skema & path endpoint `/api/v1/*` ke `OpenAPIRegistry` (Config & Feature Flags `GET /api/v1/config` dengan `FeatureFlagsSchema` / `AppConfigDataSchema` / `AppConfigResponseSchema` (`[EXISTING BE]`), Auth Core & OTP, Branches, Menu per cabang, Floor Plan, Vouchers, Reservations + guest lookup/token, Payments + status + Midtrans webhook, Profile, Media Presign, Admin Analytics & Management lengkap dengan `/{id}` dan payload toggle).
2. Jalankan `npm run openapi:generate` dan verifikasi output `shared/openapi.json` valid OpenAPI 3.0.3 serta seluruh nested object penting muncul sebagai named `$ref` di `components.schemas`.
3. Kirim handoff `shared/openapi.json` ke `Backend` untuk eksekusi upgrade `scripts/generate-php-dto.mjs` & `make generate-dto` (`DG-6` Locked — Opsi A) — Frontend tidak mengubah `scripts/generate-php-dto.mjs` maupun `backend/`.

## Acceptance Criteria

- [ ] `npm run openapi:generate` exit code 0 dan menghasilkan seluruh komponen DTO (termasuk `FeatureFlags`, `AppConfigData`, `AppConfigResponse`) di `shared/openapi.json`.
- [ ] Daftar endpoint `/api/v1/*` (termasuk `GET /api/v1/config` publik) terdokumentasi rapi di OpenAPI.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run openapi:generate && npm run typecheck
```

- **Gate Lulus**: `shared/openapi.json` ter-generate valid dan handoff kontrak siap diteruskan ke `Backend`.
