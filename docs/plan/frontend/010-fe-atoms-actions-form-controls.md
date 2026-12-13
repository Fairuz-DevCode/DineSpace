# 010 — [FE-2.1] Atoms Core: Actions & Form Controls (`02 - Atoms`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-2.1` |
| **Fase** | Fase 2 — Design System: Shared Atoms, Molecules & App Shells (`02–04`) |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`002-fe-design-tokens-theme-provider.md`](./002-fe-design-tokens-theme-provider.md) (`FE-0.2`) |
| **Dependensi Lintas Bot & Decision Gates** | Tidak ada blocker backend maupun Decision Gate |
| **Referensi** | `.figcraft` Page `02 - Atoms` (Button, IconButton, FAB, Input, SearchInput, NumberStepper, SelectTrigger, Textarea, Radio, Switch, OTPDigitBox), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/010-fe-atoms-actions-form-controls.md` |

---

## Tujuan & Konteks Singkat

Membangun primitif UI inti untuk aksi dan kontrol formulir di `frontend/src/components/ui/` mengikuti pola **`@base-ui/react`** (`useRender`, `mergeProps`, bukan Radix `asChild`) + `cva` + `cn()` serta token warna Light & Warm Espresso Dark dari `.figcraft` `02 - Atoms`.

## Scope & Non-Scope

### In Scope
- Pembaruan `button.tsx` dan `input.tsx` sesuai desain `.figcraft`.
- Pembuatan 9 komponen kontrol aksi & form: `icon-button.tsx`, `fab.tsx`, `search-input.tsx`, `number-stepper.tsx`, `select.tsx`, `textarea.tsx`, `radio-group.tsx`, `switch.tsx`, `otp-input.tsx`.
- Dukungan penuh fokus keyboard (`focus-visible:ring-2`), disabled states, dan ARIA.
- Component tests di `frontend/src/components/ui/__tests__/`.

### Out of Scope / Non-Scope
- Atoms display, status, overlays, calendar, dan upload (dikerjakan pada [`FE-2.2`](./011-fe-atoms-display-overlays-upload.md)).
- Molecules feedback & commerce (dikerjakan pada [`FE-2.3`](./012-fe-shared-feedback-commerce-molecules.md)).

## Target File

- **Modify**:
  - `frontend/src/components/ui/button.tsx`
  - `frontend/src/components/ui/input.tsx`
- **Create**:
  - `frontend/src/components/ui/icon-button.tsx`
  - `frontend/src/components/ui/fab.tsx`
  - `frontend/src/components/ui/search-input.tsx`
  - `frontend/src/components/ui/number-stepper.tsx`
  - `frontend/src/components/ui/select.tsx`
  - `frontend/src/components/ui/textarea.tsx`
  - `frontend/src/components/ui/radio-group.tsx`
  - `frontend/src/components/ui/switch.tsx`
  - `frontend/src/components/ui/otp-input.tsx`
  - `frontend/src/components/ui/__tests__/otp-input.test.tsx`
  - `frontend/src/components/ui/__tests__/number-stepper.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada (komponen UI murni).
- **Skema DTO Terkait**: Kompatibel dengan integrasi `react-hook-form` + Zod (mis. `VerifyOtpRequestSchema` 6 digit pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#b-authschemats-locked--dg-3-opsi-a)).
- **Desain `.figcraft`**: Page `02 - Atoms` — Button, IconButton, FAB, Input, SearchInput, NumberStepper, SelectTrigger, Textarea, Radio, Switch, OTPDigitBox (Light & Warm Espresso Dark).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. Ikuti pola `@base-ui/react` (`useRender`, `mergeProps`) + `cva` + `cn()`.
2. `button.tsx`: varian `primary` (`#C87A2B` / Dark `#E09142`), `secondary` (accent tint `#FEF3E8`), `outline`, `ghost`, `destructive`; size `sm` (`36px`), `md` (`44px`), `lg` (`48px`), `pill` (`rounded-full`) & `rounded-xl`; prop `isLoading` dengan spinner terintegrasi & `aria-busy`.
3. `icon-button.tsx` (`38×38` / `44×44` circular) & `fab.tsx` (`48×48` floating action button untuk Cart `+` & Bookings Walk-in `+`).
4. `search-input.tsx`: ikon search kiri + tombol clear kanan + dukungan debounce.
5. `number-stepper.tsx`: `-` / value / `+` dengan `min`, `max`, `disabled`, serta `aria-label` aksesibel.
6. `textarea.tsx`: live character counter (`0/250`) dan state error.
7. `otp-input.tsx`: 6 kotak digit (`inputMode="numeric"`), auto-advance saat ketik, Backspace mundur, ArrowLeft/Right, dan **paste 6 digit langsung**.
8. `select.tsx`, `radio-group.tsx`, `switch.tsx`: berbasis primitif `@base-ui/react` untuk keyboard nav & screen reader.

## Acceptance Criteria

- [ ] Semua komponen mendukung fokus keyboard terlihat (`focus-visible:ring-2`) dan disabled states.
- [ ] `OtpInput` lulus unit test ketik 6 digit, backspace, dan paste.
- [ ] `NumberStepper` tidak pernah melewati batas `min`/`max`.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/components/ui/__tests__/ && npm run verify
```

- **Gate Lulus**: Component tests `src/components/ui/__tests__/` dan `npm run verify` lulus.
