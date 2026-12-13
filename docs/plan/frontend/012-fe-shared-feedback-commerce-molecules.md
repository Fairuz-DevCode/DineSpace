# 012 — [FE-2.3] Shared Feedback & Commerce Molecules (`03 - Molecules`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-2.3` |
| **Fase** | Fase 2 — Design System: Shared Atoms, Molecules & App Shells (`02–04`) |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`011-fe-atoms-display-overlays-upload.md`](./011-fe-atoms-display-overlays-upload.md) (`FE-2.2`) |
| **Dependensi Lintas Bot & Decision Gates** | Tidak ada blocker backend |
| **Referensi** | `.figcraft` Page `03 - Molecules` (FormFieldGroup, PhoneNumberInputGroup, PromoCodeInput, StickyBottomSummaryBar, AlertInlineBanner, CountdownBanner, EmptyStateBlock, SelectionOptionCard, QuantityLineItem), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/012-fe-shared-feedback-commerce-molecules.md` |

---

## Tujuan & Konteks Singkat

Membangun blok molecules lintas fitur untuk feedback (empty state, error state, countdown hold timer, alert banner), sticky summary bar transaksi, dan kontrol input terkomposisi (`FormField`, `PhoneInput +62`, `QuantityLineItem`, `SelectionCard`) yang akan dipakai ulang di seluruh halaman Client dan Admin.

## Scope & Non-Scope

### In Scope
- Pembuatan komponen feedback di `frontend/src/components/feedback/`: `empty-state.tsx`, `error-state.tsx`, `countdown-banner.tsx`, `alert-banner.tsx`, `sticky-summary-bar.tsx`.
- Pembuatan molecules form & commerce di `frontend/src/components/ui/`: `form-field.tsx`, `phone-input.tsx`, `quantity-line-item.tsx`, `selection-card.tsx`.
- Component tests untuk `CountdownBanner` dan `ErrorState`.

### Out of Scope / Non-Scope
- Pembuatan layout shells navigasi (dikerjakan pada [`FE-2.4`](./013-fe-client-app-shell-containers.md) dan [`FE-2.5`](./014-fe-admin-app-shell-root-cleanup.md)).
- Wiring ke error boundary tiap halaman spesifik (dikerjakan pada Fase 4–7).

## Target File

- **Create**:
  - `frontend/src/components/feedback/empty-state.tsx`
  - `frontend/src/components/feedback/error-state.tsx`
  - `frontend/src/components/feedback/countdown-banner.tsx`
  - `frontend/src/components/feedback/alert-banner.tsx`
  - `frontend/src/components/feedback/sticky-summary-bar.tsx`
  - `frontend/src/components/ui/form-field.tsx`
  - `frontend/src/components/ui/phone-input.tsx`
  - `frontend/src/components/ui/quantity-line-item.tsx`
  - `frontend/src/components/ui/selection-card.tsx`
  - `frontend/src/components/feedback/__tests__/feedback-molecules.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada (komponen UI murni).
- **Hook Terkait**: `useCountdown()` dari [`FE-0.4`](./004-fe-api-client-formatters-hooks.md).
- **Desain `.figcraft`**: Page `03 - Molecules` + proporsi responsif Desktop Tier-C (`56px` icon, CTA primer `min-w-[240px] h-12`) untuk `E1–E7`, `AE1–AE5`, `M14e`; warna Hold Banner `#FEF3C7` (Dark `#2F2114`).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. `empty-state.tsx` & `error-state.tsx`: proporsi responsif sesuai `.figcraft` (ikon `56px` di desktop Tier-C, judul, deskripsi singkat, CTA primer `min-w-[240px] h-12` + CTA sekunder opsional) siap dipakai untuk `E1–E7`, `AE1–AE5`, `M14e`.
2. `countdown-banner.tsx`: memakai `useCountdown()`, warna hold amber (`#FEF3C7` / Dark `#2F2114`), berubah ke destructive merah saat sisa `< 2 menit`, memanggil `onExpire()` saat `00:00`.
3. `sticky-summary-bar.tsx`: fixed bottom bar (di atas Floating Bottom Nav di mobile/tablet, atau footer sticky di desktop) menampilkan ringkasan label + harga total + tombol CTA utama.
4. `phone-input.tsx`: prefix `+62` tetap + input nomor bersih tanpa leading `0`.

## Acceptance Criteria

- [ ] `CountdownBanner` memicu callback `onExpire` tepat satu kali saat waktu habis.
- [ ] `StickyBottomSummaryBar` menghormati safe-area bottom dan tidak menutupi konten utama (padding bottom cukup).

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/components/feedback/__tests__/feedback-molecules.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `CountdownBanner` & `ErrorState` serta `npm run verify` lulus.
