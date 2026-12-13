# 005 — [FE-1.1] DTO Fondasi & Auth (`common.schema.ts`, `auth.schema.ts`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-1.1` (`005-fe-dto-common-auth`) |
| **Domain** | `frontend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Frontend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/frontend/005-fe-dto-common-auth.md`](../../plan/frontend/005-fe-dto-common-auth.md) |
| **Branch** | `Fairuz-DevCode/feat-fe-001-005` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/feat-fe-001-005` |
| **Commit** | `294718f` — `feat(frontend): FE-1.1 add common and auth Zod OpenAPI DTO schemas` |

---

## 1. Ringkasan Perubahan

Pembuatan skema Zod OpenAPI fondasi (`common.schema.ts`) dan kontrak Auth/OTP (`auth.schema.ts`) selaras dengan `DG-3` dan `DG-6`:

1. Membuat `frontend/src/schemas/common.schema.ts` berisi:
   - `PaymentStatusEnum`, `DietaryTagEnum`
   - `PaginationMetaSchema`, `PaginationLinksSchema`
   - `ApiErrorSchema` (defensif terhadap variasi format `errors`)
   - `createApiResponseSchema`, `createPaginatedResponseSchema`
   - `FeatureFlagsSchema`, `AppConfigDataSchema`, `AppConfigResponseSchema` (kontrak untuk `GET /api/v1/config`)
2. Membuat `frontend/src/schemas/auth.schema.ts` yang menerapkan kontrak **`DG-3` Option A** dan **`DG-6`** (seluruh skema menggunakan named `.openapi()` schemas).
3. Memperbarui `frontend/scripts/generate-openapi.ts` untuk mendukung skema baru.
4. Menambahkan `9` unit tests pada `frontend/src/schemas/__tests__/auth.schema.test.ts`, termasuk verifikasi generasi spesifikasi OpenAPI `3.0.3`.

- **Deviasi / Penyesuaian terhadap rencana**:
  - Turut memperbarui `frontend/scripts/generate-openapi.ts` lebih awal agar verifikasi generasi OpenAPI `3.0.3` dapat diuji langsung di dalam `auth.schema.test.ts`.

---

## 2. Daftar File yang Dibuat / Diubah / Dihapus

### Dibuat (3 file)
- `frontend/src/schemas/common.schema.ts`
- `frontend/src/schemas/auth.schema.ts`
- `frontend/src/schemas/__tests__/auth.schema.test.ts`

### Diubah (1 file)
- `frontend/scripts/generate-openapi.ts`

### Dihapus
- Tidak ada.

---

## 3. Hasil Verifikasi & Gate Lulus

Verifikasi global batch `FE-0.1`–`FE-1.1` dijalankan via `cd frontend && npm run verify`:

| Gate / Pengujian | Perintah | Hasil | Catatan |
| :--- | :--- | :--- | :--- |
| **ESLint** | `npm run lint` | **PASS** | `0 error`; 1 pre-existing warning di `src/components/ui/button.tsx` yang tidak disentuh |
| **TypeScript** | `tsc --noEmit` | **PASS** | `0 error` |
| **Prettier** | `prettier --check .` | **PASS** | Format kode lolos pengecekan |
| **Vitest** | `vitest run` | **PASS** | `9/9 test files, 49/49 tests lulus` (mencakup `9` unit tests `auth.schema.test.ts` termasuk verifikasi OpenAPI `3.0.3` generation) |
| **Vite Production Build** | `tsc -b && vite build` | **PASS** | Selesai dalam `~580ms` |

---

## 4. Catatan Visual / Aksesibilitas / Handoff

- **Decision Gates**:
  - **`DG-3` (Option A)**: Kontrak Auth & OTP 6-digit dimodelkan pada `frontend/src/schemas/auth.schema.ts`.
  - **`DG-6` (Option A)**: Seluruh skema menggunakan named `.openapi()` schemas dan lolos verifikasi generasi OpenAPI `3.0.3`.
- **Keselarasan Kontrak Backend**: `FeatureFlagsSchema`, `AppConfigDataSchema`, dan `AppConfigResponseSchema` selaras dengan endpoint `GET /api/v1/config` pada [`../backend/001-be-feature-flags.md`](../backend/001-be-feature-flags.md).
- **Handoff Lintas Bot**: Handoff pengujian QA sudah otomatis dikirimkan ke bot `Testing`.
