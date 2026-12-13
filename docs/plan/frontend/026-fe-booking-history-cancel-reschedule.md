# 026 — [FE-5.4] Booking History, Cancel/Refund & Reschedule Flow (`M14–M17`, `S6`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-5.4` |
| **Fase** | Fase 5 — Checkout Midtrans, Customer Auth & Self-Service Management |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`021-fe-interactive-2d-floor-map-engine.md`](./021-fe-interactive-2d-floor-map-engine.md) (`FE-4.4`), [`024-fe-payment-confirmed-eticket-lookup.md`](./024-fe-payment-confirmed-eticket-lookup.md) (`FE-5.2`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET /reservations`, `cancel-preview`, `cancel`, `reschedule` — mock dulu), **`DG-2` [Locked by Owner]** (Batal gratis **≥ 24 jam**, `< 24 jam` fee **50%**, **reschedule H-24 max 1x**) |
| **Referensi** | `.figcraft` `M14–M14e`, `M15`, `M15b`, `M16–M16g`, `M17`, `S6`, [`docs/PRD.md` (ADR-0002)](../../PRD.md#adr-0002-pessimistic-locking-and-temporary-hold-for-double-booking-prevention), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/026-fe-booking-history-cancel-reschedule.md` |

---

## Tujuan & Konteks Singkat

Membangun seluruh fitur manajemen mandiri reservasi customer: Riwayat Booking ber-tab (`M14–M14e`, `S6`) yang tetap menampilkan Guest Lookup untuk tamu non-login, pembaruan aksi pada Detail E-Ticket (`M15`), halaman Cancel & Refund transparan (`M15b`), serta halaman Reschedule yang me-reuse `InteractiveFloorMap` (`M16–M17`), seluruhnya tunduk pada aturan final **`DG-2` [Locked by Owner]**.

## Scope & Non-Scope

### In Scope
- Komponen `BookingListCard`, `BookingsHistoryPage` (`M14–M14e`), `CancelBookingPage` (`M15b`), `RescheduleBookingPage` (`M16–M16g`), `RescheduleConfirmedPage` (`M17`), dan `BookingsSkeleton` (`S6`).
- Penambahan kontrol aksi Reschedule (`1/1 used` guard) dan Cancel pada `BookingDetailPage` (`M15`).
- Invalidation TanStack Query `['reservations']` dan `['reservation', bookingCode]` pasca mutasi.
- Component tests `cancel-booking.test.tsx` & `reschedule-booking.test.tsx`.

### Out of Scope / Non-Scope
- Manajemen booking oleh Admin (`A2–A4` dikerjakan pada [`FE-6.3`](./030-fe-admin-bookings-optimistic-status.md)).

## Target File

- **Create**:
  - `frontend/src/features/reservations/components/booking-list-card.tsx`
  - `frontend/src/features/reservations/pages/bookings-history-page.tsx`
  - `frontend/src/features/reservations/pages/cancel-booking-page.tsx`
  - `frontend/src/features/reservations/pages/reschedule-booking-page.tsx`
  - `frontend/src/features/reservations/pages/reschedule-confirmed-page.tsx`
  - `frontend/src/features/reservations/components/bookings-skeleton.tsx`
  - `frontend/src/features/reservations/__tests__/cancel-booking.test.tsx`
  - `frontend/src/features/reservations/__tests__/reschedule-booking.test.tsx`
- **Modify**:
  - `frontend/src/features/reservations/pages/booking-detail-page.tsx` *(wiring tombol Reschedule & Cancel `M15`)*

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/reservations`, `GET /api/v1/reservations/{code}/cancel-preview`, `POST /api/v1/reservations/{code}/cancel`, `PATCH /api/v1/reservations/{code}/reschedule` *(ketiga endpoint `{code}` wajib menyertakan sesi Customer pemilik atau verifikasi `contact` / `guest_access_token` hasil `POST /reservations/lookup` via header `X-Guest-Access-Token` atau query/body)*.
- **Skema DTO Terkait**: `ReservationListQuerySchema`, `CancelPreviewResponseSchema`, `CancelReservationRequestSchema`, `RescheduleReservationRequestSchema`, `GuestVerificationQuerySchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security).
- **Desain `.figcraft`**: `M14–M14e`, `M15`, `M15b`, `M16–M16g`, `M17`, `S6`.
- **Decision Gate `DG-2` [Locked by Owner]**: Aturan bisnis dikunci ke PRD/ADR-0002 — **batal gratis ≥ 24 jam** (`< 24 jam` kena fee **50%**) dan **reschedule H-24 max 1x** (`max_reschedules = 1`).

## Spesifikasi Teknis Detail

1. `BookingsHistoryPage` (`M14–M14e`, `S6`):
   - Untuk user belum login: tampilkan `GuestLookupForm` + ajakan opsional Login untuk melihat seluruh riwayat.
   - Untuk user login: 4 tab status (`All`, `Upcoming`, `Completed`, `Cancelled`) + daftar `BookingListCard` + tombol quick "Cari Booking Lain (Lookup)" + empty state `M14e`.
2. `BookingDetailPage` (`M15`): tombol aksi "Reschedule" (nonaktif dengan keterangan `Reschedule limit 1/1 used` jika `!can_reschedule`) dan "Cancel Booking" (jika `can_cancel`).
3. `CancelBookingPage` (`M15b`): muat `GET /api/v1/reservations/{code}/cancel-preview` (sertakan header `X-Guest-Access-Token` atau `contact` untuk guest non-login) → tampilkan breakdown transparan (`Paid Amount`, `Cancellation Fee 0% / 50%`, `Estimated Refund`, `ETA 3–5 business days` sesuai `DG-2` Locked), pilihan alasan batal (`RadioGroup` + catatan opsional), modal konfirmasi sebelum `POST /api/v1/reservations/{code}/cancel`.
4. `RescheduleBookingPage` (`M16–M16g`) & `RescheduleConfirmedPage` (`M17`): **reuse** `InteractiveFloorMap`, `CalendarPicker`, dan `TimeSlotPicker` dari Fase 4; bandingkan jadwal lama vs baru di summary bar; submit `PATCH /api/v1/reservations/{code}/reschedule` (dengan `X-Guest-Access-Token` / `contact` bila guest) → `M17`.

## Acceptance Criteria

- [ ] Reschedule diblokir di UI ketika `reschedule_count >= max_reschedules` (`1/1 used`).
- [ ] Cancel & Reschedule meng-invalidate TanStack Query keys `['reservations']` dan `['reservation', bookingCode]`.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/reservations/__tests__/cancel-booking.test.tsx src/features/reservations/__tests__/reschedule-booking.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `cancel-booking.test.tsx` & `reschedule-booking.test.tsx` serta `npm run verify` lulus.
