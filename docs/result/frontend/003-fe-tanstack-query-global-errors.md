# 003 — [FE-0.3] Wiring TanStack Query Global (`QueryClientProvider` & Global Error Handling)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.3` (`003-fe-tanstack-query-global-errors`) |
| **Domain** | `frontend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Frontend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/frontend/003-fe-tanstack-query-global-errors.md`](../../plan/frontend/003-fe-tanstack-query-global-errors.md) |
| **Referensi QA** | [`../../result/testing/002-qa-fe-001-005.md`](../../result/testing/002-qa-fe-001-005.md) |
| **Branch** | `Fairuz-DevCode/feat-fe-001-005` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/feat-fe-001-005` |
| **Commit** | `9b5abbb` — `feat(frontend): FE-0.3 wire TanStack Query global provider and error handling`<br>`263503ba3ff9afa23ada92885ae262ec0bc33b21` (`263503ba`) — `fix(frontend): resolve QA findings for query-client retry, admin guard, countdown, and breakpoint tests` |

---

## 1. Ringkasan Perubahan

Penyiapan instance `QueryClient` global beserta strategi retry dan penanganan error terpusat di root aplikasi:

1. Membuat `frontend/src/lib/query-client.ts` dengan konfigurasi:
   - `staleTime`: `30s`, `gcTime`: `5m`.
   - Smart retry: melewati retry untuk status `400`, `401`, `403`, `404`, `422`, dan melakukan retry maksimal `2x` untuk error `5xx` atau error jaringan.
   - Global `QueryCache` & `MutationCache` `onError` untuk menangani `401` pada portal admin (redirect ke `/admin/login?reason=expired`) dan penandaan `NETWORK_ERROR`.
2. Menghubungkan `QueryClientProvider` bersama `ThemeProvider` pada entry root `frontend/src/main.tsx`.
3. Menambahkan unit tests pada `frontend/src/lib/__tests__/query-client.test.ts` (`8` unit tests awal + `3` regression tests perbaikan QA).

### Perbaikan QA — Commit `263503ba`

Menindaklanjuti temuan QA bot `Testing` pada [`../../result/testing/002-qa-fe-001-005.md`](../../result/testing/002-qa-fe-001-005.md) (`1 major` + `3 minor`), commit `263503ba3ff9afa23ada92885ae262ec0bc33b21` (`263503ba`) menerapkan perbaikan berikut pada cakupan `FE-0.3`:

1. **Perbaikan `shouldRetryQuery` untuk `httpStatus: 0` network error** (`Temuan #1 — major`): Memastikan network error dari `ApiClientError` dengan `httpStatus: 0` tidak langsung dikembalikan `false` oleh cabang `status < 500`, sehingga tetap di-retry maksimal `2x`.
2. **Guard `/admin/login` sebelum `registeredAdminRedirect`** (`Temuan #2 — minor`): Mengevaluasi guard path `/admin/login` terlebih dahulu sebelum memanggil `registeredAdminRedirect` untuk mencegah redirect berulang ketika pengguna sudah berada di halaman login admin.
3. **Null reset pada `registerAdminSessionHandler`** (`Temuan #2 — minor`): Menambahkan dukungan reset handler singleton via `registerAdminSessionHandler(null)` demi isolasi state antar test.
4. **Regression tests di `frontend/src/lib/__tests__/query-client.test.ts`** (`Temuan #4 — minor`): Menambahkan pengujian eksplisit untuk retry `ApiClientError` dengan `httpStatus: 0` / `isNetworkError: true`, guard `/admin/login` saat `registeredAdminRedirect` aktif, dan perilaku reset `registerAdminSessionHandler(null)`.

- **Deviasi terhadap rencana**: Tidak ada.

---

## 2. Daftar File yang Dibuat / Diubah / Dihapus

### Dibuat (2 file)
- `frontend/src/lib/query-client.ts` *(diperbarui pada commit `263503ba` untuk perbaikan QA)*
- `frontend/src/lib/__tests__/query-client.test.ts` *(diperbarui pada commit `263503ba` dengan regression tests QA)*

### Diubah (1 file)
- `frontend/src/main.tsx`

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
| **Vitest** | `vitest run` | **PASS** | **`10/10 files (60/60 tests) PASS`** (mencakup regression tests baru di `query-client.test.ts`) |
| **Vite Production Build** | `tsc -b && vite build` | **PASS** | Selesai dalam `624ms` |

---

## 4. Catatan Visual / Aksesibilitas / Handoff

- **Error Handling & Isolasi Portal**: Penanganan global `401` pada portal admin mengarahkan ke `/admin/login?reason=expired` (dengan guard `/admin/login` sebelum `registeredAdminRedirect` dan dukungan reset `null`), sedangkan error jaringan (`httpStatus: 0` / `NETWORK_ERROR`) di-retry maksimal `2x` dan ditandai untuk dikonsumsi komponen error state pada fase selanjutnya.
- **Decision Gates**: Tidak ada Decision Gate khusus pada task ini.
- **Handoff Lintas Bot**: Perbaikan atas temuan QA pada [`../../result/testing/002-qa-fe-001-005.md`](../../result/testing/002-qa-fe-001-005.md) telah mendarat di commit `263503ba` dan siap untuk re-test oleh bot `Testing`. Lanjutan upgrade HTTP client dan utilitas dicatat pada [`004-fe-api-client-formatters-hooks.md`](./004-fe-api-client-formatters-hooks.md).
