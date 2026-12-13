# 030 — [FE-6.3] Admin Bookings Management & Optimistic Status Transitions (`A2–A4`, `AE2`, `AS2–AS3`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-6.3` |
| **Fase** | Fase 6 — Portal Admin / Staff (`A0–A18`, `AE1–AE5`, `AS1–AS8`) |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`028-fe-admin-staff-login-profile.md`](./028-fe-admin-staff-login-profile.md) (`FE-6.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET /admin/bookings`, `GET /admin/bookings/:code`, `PATCH /admin/bookings/:code/status` — mock dulu), **`DG-4` [Locked by Owner]** (Admin v1 `.figcraft` `A0–A18`) |
| **Referensi** | `.figcraft` `A2–A2f`, `A3`, `A4`, `AE2` (Empty Bookings), `AS2`, `AS3`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/030-fe-admin-bookings-optimistic-status.md` |

---

## Tujuan & Konteks Singkat

Membangun manajemen daftar booking staf (`/admin/bookings`) dengan pencarian kode/nama, 6 tab status sinkron URL, empty state `AE2`, `+` FAB Walk-in, serta halaman detail booking (`/admin/bookings/$bookingCode`) dengan aksi transisi status menggunakan **TanStack Query Optimistic Updates** dan rollback otomatis saat gagal.

## Scope & Non-Scope

### In Scope
- API & hooks bookings admin (`admin-bookings.api.ts`, `use-admin-bookings.ts` dengan `onMutate`/`onError` rollback/`onSettled` invalidate).
- Halaman `AdminBookingsListPage` (`A2–A2f`, `AE2`), `AdminBookingDetailPage` (`A3`/`A4`), dan `AdminBookingsSkeleton` (`AS2`/`AS3`).
- Breakdown harga deterministik dari DTO `pricing` (menghindari typo mockup `A3` `-Rp 3.500`).
- Component test `admin-bookings.test.tsx` (termasuk skenario rollback optimistic update).

### Out of Scope / Non-Scope
- Walk-In Reservation Wizard (`A5–A11` dikerjakan pada [`FE-6.4`](./031-fe-admin-walk-in-wizard.md)).
- QR Ticket Check-In Scanner (`A12` dikerjakan pada [`FE-6.5`](./032-fe-admin-qr-checkin-scanner.md)).

## Target File

- **Create**:
  - `frontend/src/features/admin/bookings/api/admin-bookings.api.ts`
  - `frontend/src/features/admin/bookings/hooks/use-admin-bookings.ts`
  - `frontend/src/features/admin/bookings/pages/admin-bookings-list-page.tsx`
  - `frontend/src/features/admin/bookings/pages/admin-booking-detail-page.tsx`
  - `frontend/src/features/admin/bookings/components/admin-bookings-skeleton.tsx`
  - `frontend/src/features/admin/bookings/__tests__/admin-bookings.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/admin/bookings`, `GET /api/v1/admin/bookings/{code}`, `PATCH /api/v1/admin/bookings/{code}/status`.
- **Skema DTO Terkait**: `ReservationDetailSchema` (dengan named schemas `ReservationTable`, `ReservationGuest`, `ReservationPricing`), `ReservationListQuerySchema`, `AdminUpdateReservationStatusRequestSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security).
- **Desain `.figcraft`**: `A2–A2f`, `A3`, `A4`, `AE2`, `AS2`, `AS3` *(perhatikan Gap #8: jangan hardcode typo diskon mockup `A3` `-Rp 3.500`)*.
- **Decision Gates**: **`DG-4` [Locked by Owner]** (cakupan Admin v1 `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1).

## Spesifikasi Teknis Detail

1. `AdminBookingsListPage` (`A2–A2f`, `AE2`, `AS2`):
   - SearchBar (cari kode booking `DB-...` atau nama tamu), 6 tab status (`All`, `Upcoming`, `Seated`, `Completed`, `No-Show`, `Cancelled`) sinkron URL search params, dan `+` FAB menuju `/admin/walk-in`.
   - Jika daftar kosong → `EmptyState` `AE2`.
2. `AdminBookingDetailPage` (`A3`/`A4`, `AS3`):
   - Tampilkan seluruh informasi tamu, meja, jadwal, item pre-order, dietary/kitchen notes, dan breakdown harga (dihitung deterministik dari DTO `pricing` — hindari typo mockup `A3`).
   - Aksi status sesuai state saat ini:
     - Jika `upcoming` (`A3`): tombol primer **"Mark as Seated"** + tombol destruktif **"Mark No-Show / Cancel & Refund"** (dengan dialog konfirmasi + alasan).
     - Jika `seated` (`A4`): tombol primer **"Mark as Completed"**.
   - Implementasi **TanStack Query Optimistic Updates** (`onMutate`, rollback di `onError`, `invalidateQueries` di `onSettled`).

## Acceptance Criteria

- [ ] Perubahan status langsung tercermin di UI dan ter-rollback otomatis jika API gagal.
- [ ] Tidak ada aksi invalid yang ditampilkan (mis. tombol "Mark as Seated" tidak muncul pada booking `completed`/`cancelled`).

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/admin/bookings/__tests__/admin-bookings.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `admin-bookings.test.tsx` (termasuk skenario rollback optimistic update) dan `npm run verify` lulus.
