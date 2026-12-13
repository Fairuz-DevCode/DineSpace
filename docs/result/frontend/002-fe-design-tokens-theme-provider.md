# 002 — [FE-0.2] Migrasi Design Tokens `01 - Foundations` (Light & Warm Espresso Dark) & ThemeProvider

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.2` (`002-fe-design-tokens-theme-provider`) |
| **Domain** | `frontend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Frontend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/frontend/002-fe-design-tokens-theme-provider.md`](../../plan/frontend/002-fe-design-tokens-theme-provider.md) |
| **Branch** | `Fairuz-DevCode/feat-fe-001-005` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/feat-fe-001-005` |
| **Commit** | `d460bd2` — `feat(frontend): FE-0.2 migrate design tokens and ThemeProvider` |

---

## 1. Ringkasan Perubahan

Migrasi penuh design tokens `.figcraft` (`01 - Foundations`) untuk **Light Mode** dan **Warm Espresso Dark Mode** serta pembaruan `ThemeProvider`:

1. Menghapus token starter (`#c96442` / `#262624`) di `frontend/src/index.css` dan menggantinya dengan palet produksi `.figcraft` `01 - Foundations`:
   - **Light Mode**: Canvas `#FAF8F5`, Brand Warm Amber `#C87A2B`.
   - **Warm Espresso Dark Mode**: Canvas `#12100E`, Surface `#231F1D` / `#262220` / `#2A2523`, Brand Warm Amber `#E09142`, Espresso Hero `#2C1E16`.
   - Meliputi status palette, radii, warm shadows, motion tokens, serta aturan aksesibilitas `prefers-reduced-motion: reduce`.
2. Memperbarui `frontend/src/components/theme-provider.tsx` dengan storage key `dinebook-theme`, hook `useTheme`, properti/helper `resolvedTheme` / `isDark` / `toggleTheme`, dan sinkronisasi preferensi OS.
3. Menambahkan inline anti-FOWT (*Flash of Wrong Theme*) script di `frontend/index.html` untuk mencegah flash warna saat reload di Warm Espresso Dark Mode.
4. Menambahkan `5` unit tests pada `frontend/src/components/__tests__/theme-provider.test.tsx`.

- **Deviasi / Penyesuaian terhadap rencana**:
  - Menambahkan perubahan pada `frontend/index.html` untuk menempatkan inline anti-FOWT script agar tema diterapkan sebelum paint awal saat reload.

---

## 2. Daftar File yang Dibuat / Diubah / Dihapus

### Dibuat (1 file)
- `frontend/src/components/__tests__/theme-provider.test.tsx`

### Diubah (3 file)
- `frontend/src/index.css`
- `frontend/index.html`
- `frontend/src/components/theme-provider.tsx`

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
| **Vitest** | `vitest run` | **PASS** | `9/9 test files, 49/49 tests lulus` (mencakup `5` unit tests `theme-provider.test.tsx`) |
| **Vite Production Build** | `tsc -b && vite build` | **PASS** | Selesai dalam `~580ms` |

---

## 4. Catatan Visual / Aksesibilitas / Handoff

- **Visual & Tema**: Token Light (`#FAF8F5`, `#C87A2B`) dan Warm Espresso Dark (`#12100E`, `#231F1D`/`#262220`/`#2A2523`, `#E09142`, `#2C1E16`) aktif beserta proteksi inline anti-FOWT di `frontend/index.html`.
- **Aksesibilitas**: Aturan `prefers-reduced-motion: reduce` diterapkan untuk pengguna dengan preferensi pengurangan gerak.
- **Decision Gates**: Tidak ada Decision Gate khusus pada task ini.
- **Handoff Lintas Bot**: Handoff pengujian QA sudah otomatis dikirimkan ke bot `Testing`. Lanjutan wiring TanStack Query dicatat pada [`003-fe-tanstack-query-global-errors.md`](./003-fe-tanstack-query-global-errors.md).
