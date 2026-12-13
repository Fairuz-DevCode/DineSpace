# 001 — [FE-0.1] Instalasi Form Dependencies & Setup Font `Satoshi`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.1` (`001-fe-form-deps-satoshi-font`) |
| **Domain** | `frontend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Frontend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/frontend/001-fe-form-deps-satoshi-font.md`](../../plan/frontend/001-fe-form-deps-satoshi-font.md) |
| **Branch** | `Fairuz-DevCode/feat-fe-001-005` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/feat-fe-001-005` |
| **Commit** | `a6703ab` — `feat(frontend): FE-0.1 install form deps and setup Satoshi font` |

---

## 1. Ringkasan Perubahan

Implementasi fondasi dependency form dan tipografi produksi `Satoshi` pada `frontend/`:

1. Menginstal `react-hook-form ^7.94.0` dan `@hookform/resolvers ^7.0.26` tanpa konflik peer dependency React 19.
2. Menyediakan font self-hosted `frontend/public/fonts/Satoshi-Variable.woff2` (weights `300–900`, `font-display: swap`) beserta `<link rel="preload">` di `frontend/index.html` agar aman untuk testing offline maupun Playwright tanpa ketergantungan CDN eksternal.
3. Mendefinisikan token tipografi `--font-sans`, `--font-display`, `--font-mono`, serta skala tipografi responsif `H1`–`H6` dan `Paragraph` di `frontend/src/index.css`.
4. Menambahkan konfigurasi format kode `frontend/.prettierrc` (`tabWidth: 2`) dan `frontend/.prettierignore`.

- **Deviasi / Penyesuaian terhadap rencana**:
  - Memilih satu file variable font self-hosted (`frontend/public/fonts/Satoshi-Variable.woff2`, weights `300–900`) alih-alih 4 file statis terpisah, ditambah token `--font-display` serta file konfigurasi Prettier (`frontend/.prettierrc` & `frontend/.prettierignore`) untuk menjaga konsistensi `prettier --check .`.

---

## 2. Daftar File yang Dibuat / Diubah / Dihapus

### Dibuat (3 file)
- `frontend/public/fonts/Satoshi-Variable.woff2`
- `frontend/.prettierrc`
- `frontend/.prettierignore`

### Diubah (4 file)
- `frontend/package.json`
- `frontend/package-lock.json`
- `frontend/index.html`
- `frontend/src/index.css`

### Dihapus
- Tidak ada.

---

## 3. Hasil Verifikasi & Gate Lulus

Verifikasi global batch `FE-0.1`–`FE-1.1` dijalankan via `cd frontend && npm run verify`:

| Gate / Pengujian | Perintah | Hasil | Catatan |
| :--- | :--- | :--- | :--- |
| **ESLint** | `npm run lint` | **PASS** | `0 error`; 1 pre-existing warning di `src/components/ui/button.tsx` yang tidak disentuh |
| **TypeScript** | `tsc --noEmit` | **PASS** | `0 error` |
| **Prettier** | `prettier --check .` | **PASS** | Format kode lolos pengecekan dengan konfigurasi `tabWidth: 2` |
| **Vitest** | `vitest run` | **PASS** | `9/9 test files, 49/49 tests lulus` (suite global batch) |
| **Vite Production Build** | `tsc -b && vite build` | **PASS** | Selesai dalam `~580ms` |

---

## 4. Catatan Visual / Aksesibilitas / Handoff

- **Tipografi & Offline Readiness**: Penggunaan `Satoshi-Variable.woff2` self-hosted dengan `font-display: swap` dan preload di `frontend/index.html` memastikan rendering tipografi stabil saat pengujian lokal/offline maupun Playwright tanpa CDN eksternal.
- **Decision Gates**: Tidak ada Decision Gate khusus pada task ini.
- **Handoff Lintas Bot**: Handoff pengujian QA sudah otomatis dikirimkan ke bot `Testing`. Lanjutan fondasi tema dan token warna dicatat pada [`002-fe-design-tokens-theme-provider.md`](./002-fe-design-tokens-theme-provider.md).
