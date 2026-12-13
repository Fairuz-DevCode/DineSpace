# 001 — [FE-0.1] Instalasi Form Dependencies & Setup Font `Satoshi`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.1` |
| **Fase** | Fase 0 — Fondasi, Dependencies, Design Tokens & Core Infrastructure |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | — *(Task awal)* |
| **Dependensi Lintas Bot & Decision Gates** | Tidak ada blocker backend maupun Decision Gate khusus |
| **Referensi** | `.figcraft` Page `01 - Foundations` (Typography), [`docs/PRD.md`](../../PRD.md), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/001-fe-form-deps-satoshi-font.md` |

---

## Tujuan & Konteks Singkat

Menyiapkan dependency validasi form berbasis Zod (`react-hook-form` + `@hookform/resolvers`) yang belum terpasang di `frontend/package.json` serta mengonfigurasi tipografi resmi `.figcraft` dengan font **`Satoshi`** dan skala tipografi responsif agar seluruh komponen pada fase selanjutnya merender font produksi (tidak jatuh ke fallback sistem).

## Scope & Non-Scope

### In Scope
- Instalasi `react-hook-form` dan `@hookform/resolvers` di `frontend/package.json`.
- Konfigurasi pemuatan font **`Satoshi`** (`400, 500, 600, 700`, `font-display: swap`) di `frontend/index.html` dan/atau self-host di `frontend/public/fonts/`.
- Definisi token `--font-sans`, `--font-mono`, dan skala tipografi responsif `.figcraft` (`H1`–`H6`, `Paragraph lg/md/sm/xsm`) di `frontend/src/index.css`.

### Out of Scope / Non-Scope
- Migrasi token warna Light & Warm Espresso Dark serta `ThemeProvider` (dikerjakan pada [`FE-0.2`](./002-fe-design-tokens-theme-provider.md)).
- Implementasi komponen input/form UI atau skema Zod DTO (dikerjakan pada Fase 1 dan Fase 2).
- Perubahan file di luar `frontend/`.

## Target File

- **Modify**:
  - `frontend/package.json`
  - `frontend/index.html`
  - `frontend/src/index.css`
- **Create** *(opsional jika self-host)*:
  - `frontend/public/fonts/Satoshi-{Regular,Medium,Semibold,Bold}.woff2`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada (setup dependency & tipografi lokal).
- **Skema DTO Terkait**: Tidak ada; dependency `@hookform/resolvers` disiapkan untuk mengonsumsi seluruh skema Zod pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#33-definisi-lengkap-10-skema-dto-zod--typescript).
- **Desain `.figcraft`**: Page `01 - Foundations` (Typography — `Satoshi` weights `400/500/600/700`, fallback `Inter`/`ui-sans-serif`, `ui-monospace` untuk kode booking `DB-2026-8412` & nomor VA).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. Instal `react-hook-form` dan `@hookform/resolvers` di `frontend/`.
2. Muat font **`Satoshi`** weight `400, 500, 600, 700` dengan `font-display: swap` (prioritas self-hosted WOFF2 di `public/fonts/`, atau `<link>` Fontshare di `index.html`).
3. Definisikan `--font-sans: 'Satoshi', 'Inter', ui-sans-serif, system-ui, sans-serif` dan `--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace` (untuk kode booking `DB-2026-8412` & nomor VA).
4. Konfigurasi skala tipografi responsif `.figcraft`: `H1` (`24/28/32px`), `H2` (`20/24/28px`), `H3` (`18/20/24px`), `H4` (`16/18/20px`), `H5` (`15/16/18px`), `H6` (`12/13/14px`), `Paragraph lg/md/sm/xsm`.

## Acceptance Criteria

- [ ] `react-hook-form` & `@hookform/resolvers` terpasang tanpa konflik peer dependency React 19.
- [ ] Font `Satoshi` ter-render sebagai font utama pada halaman awal dan `ui-monospace` tersedia untuk angka/kode.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run typecheck && npm run build
```

- **Gate Lulus Fase 0**: `npm run verify` lulus, tema Light & Warm Espresso Dark aktif, `QueryClientProvider` terpasang, dan `api-client.ts` mampu mem-parse envelope sukses/error serta mode mock.
