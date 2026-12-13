# 004 — [FE-0.4] Upgrade `api-client.ts` (Envelope `ApiResponse`, Bearer Token, Mock Router) & `formatters.ts`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.4` (`004-fe-api-client-formatters-hooks`) |
| **Domain** | `frontend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Frontend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/frontend/004-fe-api-client-formatters-hooks.md`](../../plan/frontend/004-fe-api-client-formatters-hooks.md) |
| **Referensi QA** | [`../../result/testing/002-qa-fe-001-005.md`](../../result/testing/002-qa-fe-001-005.md) |
| **Branch** | `Fairuz-DevCode/feat-fe-001-005` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/feat-fe-001-005` |
| **Commit** | `1c361ad` — `feat(frontend): FE-0.4 upgrade api-client, formatters, constants, and shared hooks`<br>`263503ba3ff9afa23ada92885ae262ec0bc33b21` (`263503ba`) — `fix(frontend): resolve QA findings for query-client retry, admin guard, countdown, and breakpoint tests` |

---

## 1. Ringkasan Perubahan

Upgrade HTTP client agar selaras penuh dengan kontrak `ApiResponse` `/api/v1` serta penambahan utilitas formatter, konstanta policy (`DG-2`), dan shared hooks:

1. Meng-upgrade `frontend/src/lib/api-client.ts`:
   - Base URL `/api/v1`.
   - Injeksi Bearer token terisolasi per portal (`client` / `admin`) serta dukungan header `X-Guest-Access-Token`.
   - Unwrap otomatis envelope `ApiResponse` (termasuk respons logout `data: null`) dan normalisasi defensif `errors: [] -> {}`.
   - Penambahan `ApiClientError`, helper `applyApiErrorsToForm`, optional runtime Zod parse, serta `VITE_USE_MOCK` router dengan simulasi latency `150–350ms`.
2. Membuat utilitas dan shared hooks baru:
   - `frontend/src/lib/formatters.ts`
   - `frontend/src/lib/constants.ts` (konstanta policy terkunci sesuai **`DG-2`**)
   - `frontend/src/hooks/use-countdown.ts`
   - `frontend/src/hooks/use-breakpoint.ts`
   - `frontend/src/vite-env.d.ts`
3. Menambahkan unit tests yang tersebar pada `api-client.test.ts`, `formatters.test.ts`, `use-countdown.test.ts`, dan (pasca perbaikan QA) `use-breakpoint.test.ts`.

### Perbaikan QA — Commit `263503ba`

Menindaklanjuti temuan QA bot `Testing` pada [`../../result/testing/002-qa-fe-001-005.md`](../../result/testing/002-qa-fe-001-005.md) (`1 major` + `3 minor`), commit `263503ba3ff9afa23ada92885ae262ec0bc33b21` (`263503ba`) menerapkan perbaikan berikut pada cakupan `FE-0.4`:

1. **Refactor `useCountdown` ke `useSyncExternalStore`** (`Temuan #3 — minor`): Mengatasi masalah `nowMs` basi saat transisi dari kondisi idle/`null` ke target `expiresAtIso` baru pada `frontend/src/hooks/use-countdown.ts`, disertai penambahan regression tests transisi idle/`null` di `frontend/src/hooks/__tests__/use-countdown.test.ts`.
2. **Penambahan unit test `useBreakpoint`** (`Temuan #4 — minor`): Membuat suite unit test baru `frontend/src/hooks/__tests__/use-breakpoint.test.ts` untuk menutup celah coverage hook breakpoint (`getBreakpointFromWidth`, boundary mobile/tablet/desktop, transisi resize, dan pembersihan listener saat unmount).

- **Deviasi / Penyesuaian terhadap rencana**:
  - Menambahkan `frontend/src/vite-env.d.ts` dan helper `applyApiErrorsToForm` pada `frontend/src/lib/api-client.ts` untuk mendukung typing variabel environment Vite dan pemetaan error validasi ke form.

---

## 2. Daftar File yang Dibuat / Diubah / Dihapus

### Dibuat (9 file)
- `frontend/src/lib/formatters.ts`
- `frontend/src/lib/constants.ts`
- `frontend/src/hooks/use-countdown.ts` *(di-refactor ke `useSyncExternalStore` pada commit `263503ba`)*
- `frontend/src/hooks/use-breakpoint.ts`
- `frontend/src/vite-env.d.ts`
- `frontend/src/lib/__tests__/api-client.test.ts`
- `frontend/src/lib/__tests__/formatters.test.ts`
- `frontend/src/hooks/__tests__/use-countdown.test.ts` *(diperbarui dengan regression tests pada commit `263503ba`)*
- `frontend/src/hooks/__tests__/use-breakpoint.test.ts` *(ditambahkan pada commit `263503ba`)*

### Diubah (1 file)
- `frontend/src/lib/api-client.ts`

### Dihapus
- Tidak ada.

---

## 3. Hasil Verifikasi & Gate Lulus

Verifikasi global terbaru pasca commit perbaikan QA `263503ba` untuk batch `FE-0.1`–`FE-1.1` dijalankan via `cd frontend && npm run verify`:

| Gate / Pengujian | Perintah | Hasil | Catatan |
| :--- | :--- | :--- | :--- |
| **ESLint** | `npm run lint` | **PASS** | `0 error` |
| **TypeScript** | `tsc --noEmit` | **PASS** | `0 error` |
| **Prettier** | `prettier --check .` | **PASS** | Format kode lolos pengecekan |
| **Vitest** | `vitest run` | **PASS** | **`10/10 files (60/60 tests) PASS`** (mencakup `api-client.test.ts`, `formatters.test.ts`, `use-countdown.test.ts`, dan `use-breakpoint.test.ts`) |
| **Vite Production Build** | `tsc -b && vite build` | **PASS** | Selesai dalam `624ms` |

---

## 4. Catatan Visual / Aksesibilitas / Handoff

- **Decision Gates**: **`DG-2`** terkunci dan dijadikan single source of truth pada `frontend/src/lib/constants.ts`.
- **Keselarasan Kontrak Backend**: Envelope `ApiResponse` (termasuk `data: null` pada logout dan normalisasi defensif `errors: [] -> {}`), isolasi Bearer token `client`/`admin`, serta header `X-Guest-Access-Token` siap dipakai baik dalam mode `VITE_USE_MOCK` maupun live API `/api/v1`.
- **Handoff Lintas Bot**: Perbaikan atas temuan QA pada [`../../result/testing/002-qa-fe-001-005.md`](../../result/testing/002-qa-fe-001-005.md) telah mendarat di commit `263503ba` dan siap untuk re-test oleh bot `Testing`. Lanjutan DTO fondasi & auth dicatat pada [`005-fe-dto-common-auth.md`](./005-fe-dto-common-auth.md).
