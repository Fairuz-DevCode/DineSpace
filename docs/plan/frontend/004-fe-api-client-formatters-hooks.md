# 004 — [FE-0.4] Upgrade `api-client.ts` (Envelope `ApiResponse`, Bearer Token, Mock Router) & `formatters.ts`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.4` |
| **Fase** | Fase 0 — Fondasi, Dependencies, Design Tokens & Core Infrastructure |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`003-fe-tanstack-query-global-errors.md`](./003-fe-tanstack-query-global-errors.md) (`FE-0.3`) |
| **Dependensi Lintas Bot & Decision Gates** | Selaras `Backend` `ApiResponse.php`; **`DG-2` [Locked by Owner]** (Hold 15 menit, batal gratis ≥ 24 jam / `< 24 jam` fee 50%, reschedule H-24 max 1x) |
| **Referensi** | `backend/app/Modules/Core/Support/ApiResponse.php`, `frontend/src/lib/api-client.ts`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/004-fe-api-client-formatters-hooks.md` |

---

## Tujuan & Konteks Singkat

Menyelaraskan `frontend/src/lib/api-client.ts` dengan envelope standar `ApiResponse` Laravel (`/api/v1`), mendukung injeksi Bearer token terisolasi antara portal `client` dan `admin`, serta menyediakan mock handler registry (`VITE_USE_MOCK=true`) agar frontend dapat dikembangkan end-to-end paralel dengan backend. Sekaligus membangun utilitas formatter IDR/tanggal/WhatsApp, konstanta policy terpusat (`DG-2`), dan shared hooks (`useCountdown`, `useBreakpoint`).

## Scope & Non-Scope

### In Scope
- Upgrade `frontend/src/lib/api-client.ts` (base URL `/api/v1`, header Bearer per portal, unwrap envelope sukses, `ApiClientError`, validasi opsional `ZodType<T>`, integrasi `VITE_USE_MOCK === 'true'`).
- Pembuatan `frontend/src/lib/formatters.ts` dan `frontend/src/lib/constants.ts`.
- Pembuatan shared hooks `frontend/src/hooks/use-countdown.ts` dan `frontend/src/hooks/use-breakpoint.ts`.
- Penambahan unit test di `frontend/src/lib/__tests__/` dan `frontend/src/hooks/__tests__/`.

### Out of Scope / Non-Scope
- Implementasi data mock domain dan Zustand stores (dikerjakan pada [`FE-1.5`](./009-fe-mock-fixtures-zustand-stores.md)).
- Modifikasi file backend `ApiResponse.php`.

## Target File

- **Modify**:
  - `frontend/src/lib/api-client.ts`
- **Create**:
  - `frontend/src/lib/formatters.ts`
  - `frontend/src/lib/constants.ts`
  - `frontend/src/hooks/use-countdown.ts`
  - `frontend/src/hooks/use-breakpoint.ts`
  - `frontend/src/lib/__tests__/api-client.test.ts`
  - `frontend/src/lib/__tests__/formatters.test.ts`
  - `frontend/src/hooks/__tests__/use-countdown.test.ts`

## Kontrak Data, API & Desain

- **Envelope Backend (Locked)**:
  - Sukses: `{ status: 'success', message, data }` (untuk `POST /auth/logout` → `data: null`)
  - Paginated: `{ status: 'success', message, data: [], meta, links }` (`links`: `first`, `last`, `prev`, `next` nullable)
  - Error: `{ status: 'error', error_code, message, errors }` — `errors` berupa JSON object `{}` (FE wajib defensif menormalisasi bila menerima array kosong `[]`); tangani error code `UNAUTHORIZED` (401), `FORBIDDEN` (403), `RESOURCE_NOT_FOUND` (404), `VALIDATION_ERROR` (422), `RATE_LIMITED` (429), dan `INTERNAL_ERROR` (500).
  - Lihat [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#31-keselarasan-kontrak-api--konvensi-backend-aktual) dan [`backend/README.md`](../backend/README.md).
- **Decision Gate `DG-2` [Locked by Owner]**: Nilai konstanta di `constants.ts` dikunci ke aturan PRD/ADR-0002 — **hold 15 menit** (`HOLD_DURATION_MINUTES = 15`), **batal gratis ≥ 24 jam** (`FREE_CANCEL_HOURS = 24`, `< 24 jam` fee `50%` via `LATE_CANCEL_FEE_PERCENT = 50`), dan **reschedule H-24 max 1x** (`MAX_RESCHEDULES = 1`), menjadi single source of truth bagi seluruh layar termasuk `M6`, `M11`, `M15b`, `M18f` (Policy), dan `E1` (Hold Expired).

## Spesifikasi Teknis Detail

1. Upgrade `api-client.ts`:
   - Standarisasi base URL ke `/api/v1` (via `VITE_API_BASE_URL ?? '/api/v1'`).
   - Injeksi otomatis header `Authorization: Bearer <token>` (mendukung konteks `portal: 'client' | 'admin'` agar token tidak tertukar), opsional header `X-Guest-Access-Token` untuk endpoint self-service guest (`GET /reservations/{code}`, `cancel-preview`, `cancel`, `reschedule`), dan `Accept: application/json`.
   - Unwrap otomatis envelope sukses `{ status: 'success', message, data, meta?, links? }` dan ubah envelope error `{ status: 'error', error_code, message, errors }` (normalisasi defensif jika `errors` berupa `[]` menjadi `{}`) menjadi custom class `ApiClientError` (membawa `httpStatus`, `errorCode`, `fieldErrors`).
   - Tambahkan parameter opsional `schema?: ZodType<T>` untuk runtime validation respons.
   - Integrasikan flag `VITE_USE_MOCK === 'true'` dengan mock handler registry agar endpoint domain yang belum dibuat backend bisa langsung merespons dengan simulasi latency (`150–350ms`).
2. Buat `formatters.ts`:
   - `formatIDR(50000)` → `"Rp 50.000"`
   - `formatCompactIDR(24200000)` → `"Rp 24,2 jt"`
   - `formatBookingDateTime('2026-12-17', '19:00', '21:00')` → `"Thu, 17 Dec · 19:00–21:00"`
   - `formatPhoneDisplay('+6281234567890')` & `normalizeWhatsapp('+62...')`
3. Buat `constants.ts` (nilai policy terpusat sesuai `DG-2`: `TABLE_DEPOSIT_AMOUNT = 50_000`, `HOLD_DURATION_MINUTES = 15`, `FREE_CANCEL_HOURS = 24`, `LATE_CANCEL_FEE_PERCENT = 50`, `MAX_RESCHEDULES = 1`, `FLOOR_MAP_POLL_INTERVAL_MS = 10_000`).
4. Buat shared hooks: `useCountdown(expiresAtIso)` (mengembalikan `remainingSeconds`, `formattedMmSs`, `isExpired`, `isUrgent`) dan `useBreakpoint()` (`mobile < 768`, `tablet 768–1279`, `desktop >= 1280`).

## Acceptance Criteria

- [ ] `ApiClientError` memetakan field validation errors Laravel (`422`) siap dipakai oleh `react-hook-form` `setError()`.
- [ ] Seluruh formatter dan `useCountdown` memiliki unit test lolos 100%.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/lib/__tests__/ src/hooks/__tests__/ && npm run verify
```

- **Gate Lulus Fase 0**: `npm run verify` lulus, tema Light & Warm Espresso Dark aktif, `QueryClientProvider` terpasang, dan `api-client.ts` mampu mem-parse envelope sukses/error serta mode mock.
