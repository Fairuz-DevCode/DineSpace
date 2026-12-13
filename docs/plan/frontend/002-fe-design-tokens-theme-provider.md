# 002 — [FE-0.2] Migrasi Design Tokens `01 - Foundations` (Light & Warm Espresso Dark) & ThemeProvider

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.2` |
| **Fase** | Fase 0 — Fondasi, Dependencies, Design Tokens & Core Infrastructure |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`001-fe-form-deps-satoshi-font.md`](./001-fe-form-deps-satoshi-font.md) (`FE-0.1`) |
| **Dependensi Lintas Bot & Decision Gates** | Tidak ada blocker backend maupun Decision Gate khusus |
| **Referensi** | `.figcraft` Page `01 - Foundations` (219 variables: `Brand`, `Alias`, `Mapped`, `Responsive`), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/002-fe-design-tokens-theme-provider.md` |

---

## Tujuan & Konteks Singkat

Mengganti palet warna starter (`#c96442`, `#262624`) di `frontend/src/index.css` dengan seluruh token produksi `.figcraft` (`01 - Foundations`) untuk **Light Mode** dan **Warm Espresso Dark Mode**, sekaligus memperbarui `ThemeProvider` agar terhubung mulus ke toggle Dark Mode pada layar profil Client (`M18`) dan Admin (`A16`).

## Scope & Non-Scope

### In Scope
- Migrasi seluruh CSS custom properties (`@theme` Tailwind v4 + `:root` + `.dark`) untuk canvas, surface, border, text, brand Warm Amber, accent tint, espresso hero, hold banner, status palette, radius, warm elevation shadows, dan motion tokens.
- Penambahan `@media (prefers-reduced-motion: reduce)` untuk menonaktifkan transisi non-esensial.
- Pembaruan `frontend/src/components/theme-provider.tsx` (storage key `dinebook-theme`, hook `useTheme()`, anti-FOWT).
- Penambahan unit test `theme-provider.test.tsx`.

### Out of Scope / Non-Scope
- Pembuatan komponen UI Atoms/Molecules (dikerjakan pada Fase 2).
- Wiring layar Profile `M18` dan `A16` (dikerjakan pada [`FE-5.5`](./027-fe-customer-profile-dietary-policy.md) dan [`FE-6.1`](./028-fe-admin-staff-login-profile.md)).

## Target File

- **Modify**:
  - `frontend/src/index.css`
  - `frontend/src/components/theme-provider.tsx`
- **Create**:
  - `frontend/src/components/__tests__/theme-provider.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada.
- **Skema DTO Terkait**: Tidak ada.
- **Desain `.figcraft`**: Page `01 - Foundations` (219 variables dalam 4 koleksi `Brand`, `Alias`, `Mapped [light/dark]`, `Responsive [1440/768/390]`). Detail ringkasan token tersedia di [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#12-design-tokens--styling-light-vs-warm-espresso-dark).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. Ganti seluruh CSS custom properties starter (`#c96442`, `#262624`) di `src/index.css` (`@theme` Tailwind v4 + `:root` + `.dark`) ke token produksi `.figcraft`:
   - **Canvas**: Light `#FAF8F5` · Dark `#12100E`
   - **Surface Card / Nav / Input**: Light `#FFFFFF` / `#FFFFFF` / `#F5F5F7` · Dark `#231F1D` / `#262220` / `#2A2523`
   - **Border / Strong Border**: Light `#EDE4D8` / `#DDD5CC` · Dark `#332E2B` / `#4A3F38`
   - **Text Primary / Secondary / Muted**: Light `#1C1917` / `#6B625B` / `#8A7B70` · Dark `#FAF8F5` / `#A8A29E` / `#8A7B70`
   - **Brand Primary (Warm Amber)**: Light `#C87A2B` (hover `#A6621E`, fg `#FFFFFF`) · Dark `#E09142` (hover `#C87A2B`, fg `#12100E`)
   - **Accent Tint / Espresso Hero / Hold Banner**: `#FEF3E8` (Dark `#3B2618`) · `#2C1E16` (Admin `A1` Revenue Hero) · `#FEF3C7` (Dark `#2F2114`)
   - **Status Palette**: Success `#16A34A` / `#22C55E`, Warning `#D97706`, Destructive `#DC2626`, Info `#2563EB` / `#5182EF`.
   - **Radius**: `6px`, `8px`, `12px`, `16px`, `24px`, `9999px`.
   - **Warm Elevation Shadows**: `0 2px 8px rgba(28,25,23,0.08)`, `0 6px 20px rgba(28,25,23,0.12)`, `0 12px 32px rgba(28,25,23,0.18)`.
   - **Motion Tokens**: `--duration-snappy: 150ms` (`cubic-bezier(0.2,0,0,1)`), `--duration-default: 200ms` (`cubic-bezier(0.3,0,0,1)`), `--duration-modal: 300ms` (`cubic-bezier(0.22,1,0.36,1)`), plus `@media (prefers-reduced-motion: reduce)`.
2. Update `theme-provider.tsx`: ganti storage key menjadi `dinebook-theme`, sediakan hook `useTheme()` yang dapat langsung diikat ke switch Dark Mode di `M18` dan `A16` tanpa flash of wrong theme.

## Acceptance Criteria

- [ ] Tidak ada lagi sisa hex starter `#c96442` di `src/index.css`.
- [ ] Toggle Light ↔ Warm Espresso Dark mengubah seluruh surface, border, text, dan brand tokens secara konsisten.
- [ ] `prefers-reduced-motion: reduce` menonaktifkan transisi non-esensial.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/components/__tests__/theme-provider.test.tsx && npm run verify
```

- **Gate Lulus**: Unit test `theme-provider.test.tsx` lulus dan `npm run verify` hijau.
