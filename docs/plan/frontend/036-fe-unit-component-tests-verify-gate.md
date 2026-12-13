# 036 — [FE-7.3] Unit & Component Test Suite & Gate `npm run verify`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-7.3` |
| **Fase** | Fase 7 — Parity States, Aksesibilitas, Visual QA, Automated Testing & Verifikasi |
| **Owner Bot** | `Frontend` *(Baseline test suite untuk `Testing`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`035-fe-responsive-visual-theme-a11y-qa.md`](./035-fe-responsive-visual-theme-a11y-qa.md) (`FE-7.2`) |
| **Dependensi Lintas Bot & Decision Gates** | `Testing` (baseline unit & component tests sebelum E2E) |
| **Referensi** | `frontend/package.json` (`verify` script), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/036-fe-unit-component-tests-verify-gate.md` |

---

## Tujuan & Konteks Singkat

Melengkapi cakupan unit & component test pada seluruh area berisiko tinggi (Zod DTOs, kalkulasi pricing/store, Interactive 2D Floor Map, komponen form/timer/upload, optimistic updates & rollback Admin, dan isolasi route guard `_admin.tsx`), lalu memastikan gerbang kualitas akhir **`npm run verify`** lulus 100% hijau.

## Scope & Non-Scope

### In Scope
- Penambahan & pembaruan unit/component test suites di `frontend/src/**/__tests__/*.test.ts(x)` mencakup 6 area risiko tinggi.
- Eksekusi penuh `npm run verify` (`eslint` + `tsc --noEmit` + `prettier --check` + `vitest run` + `vite build`) dan perbaikan bila masih ditemukan warning/error.

### Out of Scope / Non-Scope
- Penyusunan & eksekusi skenario E2E Playwright (dikerjakan/di-handoff pada [`FE-7.4`](./037-fe-e2e-handoff-docs-report.md)).

## Target File

- **Create / Update**:
  - Test suites di `frontend/src/**/__tests__/*.test.ts(x)`

## Kontrak Data, API & Desain

- **Cakupan Verifikasi**:
  1. Seluruh 10 skema Zod DTO di `frontend/src/schemas/`.
  2. `pricing.ts`, `useBookingCartStore`, dan `useWalkInStore`.
  3. `InteractiveFloorMap` (pilih meja, kapasitas kurang, polling conflict, keyboard nav).
  4. `OtpInput`, `CountdownBanner`, `CalendarPicker`, `FileDropzone`.
  5. Optimistic updates & rollback di Admin Bookings, Menu Stock, dan Vouchers.
  6. Route guard `_admin.tsx` (isolasi sesi Client vs Admin).

## Spesifikasi Teknis Detail

1. Lengkapi cakupan unit & component test pada area berisiko tinggi:
   - Semua Zod DTO schemas (`src/schemas/`).
   - Kalkulasi `pricing.ts` & `useBookingCartStore` / `useWalkInStore` (deposit waive, promo `%` + cap, fixed promo, min spend).
   - `InteractiveFloorMap` (pilih meja, kapasitas kurang, polling conflict, keyboard nav).
   - `OtpInput`, `CountdownBanner`, `CalendarPicker`, `FileDropzone`.
   - Optimistic updates & rollback di Admin Bookings, Menu Stock, dan Vouchers.
   - Route guard `_admin.tsx` (isolasi sesi Client vs Admin).
2. Jalankan `npm run verify` (`eslint` + `tsc --noEmit` + `prettier --check` + `vitest run` + `vite build`).

## Acceptance Criteria

- [ ] `npm run verify` lulus dengan exit code 0 tanpa warning/error baru.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run verify
```

- **Gate Lulus**: Output penuh `npm run verify` 100% hijau (0 lint error, 0 type error, 0 format diff, seluruh test lulus, build produksi bersih).
