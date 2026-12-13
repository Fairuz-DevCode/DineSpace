# 022 — [FE-4.5] Floor Map Booking Page, Date/Slot Overlays, Table Hold & Deposit Gate (`M5f`, `M6`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-4.5` |
| **Fase** | Fase 4 — Fitur Client Core: Discovery, Menu, Cart & Interactive 2D Floor Map |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`020-fe-client-cart-vouchers-notes.md`](./020-fe-client-cart-vouchers-notes.md) (`FE-4.3`), [`021-fe-interactive-2d-floor-map-engine.md`](./021-fe-interactive-2d-floor-map-engine.md) (`FE-4.4`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`POST /floor-plan/holds`, `POST /reservations` — mock dulu), **`DG-2` [Locked by Owner]** (Hold **15 menit**, batal gratis **≥ 24 jam** / `< 24 jam` fee 50%, reschedule H-24 max 1x) |
| **Referensi** | `.figcraft` `M5–M5f`, `M6` (Table Deposit Required), `CompactCalendarDatePickerOverlay`, [`docs/PRD.md`](../../PRD.md#7-architecture-decision-records) ([ADR-0002](../../PRD.md#adr-0002-pessimistic-locking-and-temporary-hold-for-double-booking-prevention), [ADR-0003](../../PRD.md#adr-0003-hybrid-guest-booking-with-sanctum-auth)), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/022-fe-floor-map-booking-hold-deposit.md` |

---

## Tujuan & Konteks Singkat

Menyusun halaman lengkap pemilihan meja (`/book/floor-map`) dengan area switcher, calendar overlay (`M5f`), time slot picker, party size, dan form guest details (terbuka bagi Guest Booking tanpa login sesuai ADR-0003), lalu mengunci temporary hold meja **15 menit** (`DG-2` Locked) sebelum bercabang ke Deposit Gate (`/book/deposit`, `M6`) untuk booking tanpa menu atau langsung ke Checkout (`/payment/$reservationId`) untuk booking dengan pre-order.

## Scope & Non-Scope

### In Scope
- Pembuatan `TimeSlotPicker`, `FloorMapBookingPage` (`M5–M5f`), dan `TableDepositPage` (`M6`).
- Integrasi `POST /api/v1/floor-plan/holds` dan `POST /api/v1/reservations` dengan penyimpanan `hold_id` & `expires_at` ke `useBookingCartStore`.
- Jalur upsell di `M6` ("Pre-Order Menu & Bebas Deposit") yang kembali ke `/menu` sambil mempertahankan pilihan meja.
- Integration test flow `FloorMapBookingPage` → `TableDepositPage`.

### Out of Scope / Non-Scope
- Halaman pembayaran Midtrans (`M10–M12` dikerjakan pada [`FE-5.1`](./023-fe-midtrans-checkout-instructions.md) dan [`FE-5.2`](./024-fe-payment-confirmed-eticket-lookup.md)).

## Target File

- **Create**:
  - `frontend/src/features/floor-plan/components/time-slot-picker.tsx`
  - `frontend/src/features/floor-plan/pages/floor-map-booking-page.tsx`
  - `frontend/src/features/payment/pages/table-deposit-page.tsx`
  - `frontend/src/features/floor-plan/__tests__/floor-map-booking-flow.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API `[MOCK DULU / BUTUH BE]`**: `POST /api/v1/floor-plan/holds`, `POST /api/v1/reservations`.
- **Skema DTO Terkait**: `CreateTableHoldRequestSchema`, `TableHoldResponseSchema`, `CreateReservationRequestSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md).
- **Desain `.figcraft`**: `M5–M5f`, `M6` (Table Deposit `Rp 50.000`), `CompactCalendarDatePickerOverlay`.
- **Decision Gate `DG-2` [Locked by Owner]**: Durasi hold meja dikunci **15 menit** dan aturan refund deposit di `M6` mengikuti **batal gratis ≥ 24 jam** (`< 24 jam` fee 50%, reschedule H-24 max 1x) dari `constants.ts`.

## Spesifikasi Teknis Detail

1. `FloorMapBookingPage` (`M5–M5f`):
   - Kontrol atas: `SegmentedTabSwitcher` area (`Indoor`, `Outdoor`, `VIP`), tombol trigger `CalendarPicker` overlay (`M5f`), `TimeSlotPicker` interval 30 menit durasi 2 jam (`18:00–20:00`, `18:30–20:30`, `19:00–21:00`, dll.), dan `NumberStepper` Party Size.
   - Form ringkas Guest Details (Name, WhatsApp `+62`, Email opsional — terisi otomatis jika user login, tetap terbuka untuk Guest Booking sesuai ADR-0003).
   - `StickyBottomSummaryBar`: menampilkan meja terpilih (`T2 · Indoor · 4 Guests`) + CTA "Lanjut".
   - Saat klik "Lanjut": panggil `POST /api/v1/floor-plan/holds` → simpan `hold_id` & `expires_at` ke `useBookingCartStore`:
     - Jika `itemCount === 0` → arahkan ke `/book/deposit` (`M6`).
     - Jika `itemCount > 0` → panggil `POST /api/v1/reservations` → arahkan ke `/payment/$reservationId` (`M10`).
2. `TableDepositPage` (`M6`):
   - Tampilkan rincian deposit `Rp 50.000` (dipotong dari tagihan akhir saat makan / refundable sesuai policy `DG-2` [Locked by Owner]: batal gratis ≥ 24 jam, `< 24 jam` fee 50%), `CountdownBanner` hold aktif (15 menit), tombol upsell **"Pre-Order Menu & Bebas Deposit"** (kembali ke `/menu` sambil mempertahankan meja terpilih), dan tombol primer **"Lanjut Bayar Deposit Rp 50.000"** (`POST /api/v1/reservations` → `/payment/$reservationId`).

## Acceptance Criteria

- [ ] Hold meja dibuat sebelum checkout dan `expires_at` tampil konsisten di `M6` dan `M10–M11`.
- [ ] Guest dapat menyelesaikan alur tanpa dipaksa login.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/floor-plan/__tests__/floor-map-booking-flow.test.tsx && npm run verify
```

- **Gate Lulus Fase 4**: Customer bisa memilih cabang/menu/voucher/notes → memilih area, tanggal, slot, dan node meja pada 2D SVG Floor Map → mengunci hold meja → masuk ke Deposit (`M6`) atau Payment (`M10`).
