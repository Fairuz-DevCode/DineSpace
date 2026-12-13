# 011 — [FE-2.2] Atoms Display, Status, Overlays & Upload (`02 - Atoms`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-2.2` |
| **Fase** | Fase 2 — Design System: Shared Atoms, Molecules & App Shells (`02–04`) |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`010-fe-atoms-actions-form-controls.md`](./010-fe-atoms-actions-form-controls.md) (`FE-2.1`) |
| **Dependensi Lintas Bot & Decision Gates** | Tidak ada blocker backend |
| **Referensi** | `.figcraft` Page `02 - Atoms` & `04 - Organisms` (StatusBadge, TimeSlotChip, FilterChip, TabTrigger, Avatar, Price, Divider, Spinner, Skeleton, ImageAspectFrame, Logo, ModalDialog, CompactCalendar, FileUploadDropzone), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/011-fe-atoms-display-overlays-upload.md` |

---

## Tujuan & Konteks Singkat

Melengkapi pustaka primitif UI di `frontend/src/components/ui/` untuk tampilan data, status semantik, tab, modal/bottom sheet, pemilih tanggal kompak (`M5f`/`M16f`/`A8b`), dan dropzone unggah foto (`M18b2`/`A14b`/`A16b`) yang konsisten di Light & Warm Espresso Dark Mode.

## Scope & Non-Scope

### In Scope
- Pembaruan `frontend/src/components/ui/card.tsx` ke token surface/border/shadow `.figcraft`.
- Pembuatan 13 komponen: `badge.tsx`, `chip.tsx`, `tabs.tsx`, `avatar.tsx`, `divider.tsx`, `spinner.tsx`, `skeleton.tsx`, `dialog.tsx`, `bottom-sheet.tsx`, `calendar-picker.tsx`, `file-dropzone.tsx`, `brand-logo.tsx`, `image-frame.tsx`.
- Component tests untuk `Badge`, `CalendarPicker`, dan `FileDropzone`.

### Out of Scope / Non-Scope
- Integrasi `FileDropzone` dengan presigned S3 upload (`useMediaUpload` dikerjakan pada [`FE-5.5`](./027-fe-customer-profile-dietary-policy.md)).
- Molecules feedback & app shells (dikerjakan pada [`FE-2.3`](./012-fe-shared-feedback-commerce-molecules.md)–[`FE-2.5`](./014-fe-admin-app-shell-root-cleanup.md)).

## Target File

- **Modify**:
  - `frontend/src/components/ui/card.tsx`
- **Create**:
  - `frontend/src/components/ui/badge.tsx`
  - `frontend/src/components/ui/chip.tsx`
  - `frontend/src/components/ui/tabs.tsx`
  - `frontend/src/components/ui/avatar.tsx`
  - `frontend/src/components/ui/divider.tsx`
  - `frontend/src/components/ui/spinner.tsx`
  - `frontend/src/components/ui/skeleton.tsx`
  - `frontend/src/components/ui/dialog.tsx`
  - `frontend/src/components/ui/bottom-sheet.tsx`
  - `frontend/src/components/ui/calendar-picker.tsx`
  - `frontend/src/components/ui/file-dropzone.tsx`
  - `frontend/src/components/ui/brand-logo.tsx`
  - `frontend/src/components/ui/image-frame.tsx`
  - `frontend/src/components/ui/__tests__/badge-calendar-dropzone.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada (komponen UI murni).
- **Skema DTO Terkait**: 7 status `ReservationStatusEnum` & aturan validasi `MediaUploadPresignRequestSchema` (`image/jpeg|png|webp`, max `5 MB`) pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md).
- **Desain `.figcraft`**: `StatusBadge` (7 status), `TimeSlotChip`, `FilterChip`, `TabTrigger`, `Avatar`, `Price`, `Divider`, `Spinner`, `Skeleton`, `ImageAspectFrame`, `Logo`, `ModalDialog`, `CompactCalendarDatePickerOverlay`, `FileUploadDropzone`.
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. `badge.tsx`: 7 varian status semantik (`upcoming`, `seated`, `completed`, `no_show`, `cancelled`, `pending_payment`, `sold_out`) + badge `halal`, `vegetarian`, `promo`, `signature`.
2. `chip.tsx`: `TimeSlotChip` (active amber fill, unavailable muted/line-through) & `FilterChip` (kategori & quick dietary notes).
3. `tabs.tsx`: 2 varian — `underline` (status booking) dan `pill` (segmented area Indoor/Outdoor/VIP).
4. `divider.tsx`: varian `solid` & `dashed` (untuk potongan tiket E-Ticket `DigitalReceiptTicketCard`).
5. `dialog.tsx` & `bottom-sheet.tsx`: berbasis `@base-ui/react` Dialog; `bottom-sheet` tampil sebagai slide-up sheet di mobile dan centered modal di desktop (`300ms` easing).
6. `calendar-picker.tsx`: compact date picker (`M5f`/`M16f`/`A8b`) dengan disable tanggal masa lalu, highlight today & selected date, navigasi bulan, dan keyboard arrow support.
7. `file-dropzone.tsx`: validasi client-side JPG/PNG/WebP max `5 MB`, preview 1:1, tombol ganti/hapus (`M18b2`, `A14b`, `A16b`).

## Acceptance Criteria

- [ ] Seluruh 7 status badge memiliki kontras teks ≥ 4.5:1 di Light & Dark Mode.
- [ ] `CalendarPicker` menonaktifkan tanggal lampau dan mengembalikan format ISO `YYYY-MM-DD`.
- [ ] `FileDropzone` menolak file > 5 MB atau format tidak didukung dengan pesan error jelas.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/components/ui/__tests__/badge-calendar-dropzone.test.tsx && npm run verify
```

- **Gate Lulus**: Component tests untuk `Badge`, `CalendarPicker`, `FileDropzone` dan `npm run verify` lulus.
