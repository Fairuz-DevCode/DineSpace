# 031 — [FE-6.4] Walk-In Reservation Wizard (`A5–A11`, `AE3`, `AS4–AS6`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-6.4` |
| **Fase** | Fase 6 — Portal Admin / Staff (`A0–A18`, `AE1–AE5`, `AS1–AS8`) |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`021-fe-interactive-2d-floor-map-engine.md`](./021-fe-interactive-2d-floor-map-engine.md) (`FE-4.4`), [`023-fe-midtrans-checkout-instructions.md`](./023-fe-midtrans-checkout-instructions.md) (`FE-5.1`), [`030-fe-admin-bookings-optimistic-status.md`](./030-fe-admin-bookings-optimistic-status.md) (`FE-6.3`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`POST /reservations` `source: 'walk_in'` khusus staf / `POST /admin/bookings`, `POST /payments`, `GET /payments/{id}/status` — mock paralel dgn BE), **`DG-4` [Locked by Owner]** (Admin v1 `.figcraft` `A0–A18`) |
| **Referensi** | `.figcraft` `A5`, `A6`, `A7`, `A7b`, `A8–A8c`, `A9–A11`, `AE3`, `AS4–AS6`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/031-fe-admin-walk-in-wizard.md` |

---

## Tujuan & Konteks Singkat

Membangun wizard reservasi walk-in (`/admin/walk-in`) multi-langkah yang terkontrol melalui URL `?step=type|menu|cart|floor|payment|done` menggunakan store terisolasi **`useWalkInStore`** serta memaksimalkan reuse komponen Fase 4 & 5 (`MenuCard`, `VoucherCard`, `InteractiveFloorMap`, `CalendarPicker`, `TimeSlotPicker`, dan alur Midtrans Payment).

## Scope & Non-Scope

### In Scope
- Pembuatan `WalkInWizardPage` dan 5 komponen langkah: `WalkInTypeStep` (`A5`), `WalkInMenuStep` (`A6`, `AS4`), `WalkInCartStep` (`A7`/`A7b`, `AS5`/`AS6`), `WalkInFloorStep` (`A8–A8c`), `WalkInPaymentStep` (`A9–A11`, `AE3`).
- Isolasi penuh state ke `useWalkInStore` (tidak menyentuh `useBookingCartStore`).
- Pengiriman `source: 'walk_in'` pada `CreateReservationRequest` dan reset store pasca lunas (`A11`).
- Integration test kedua jalur wizard (Table Deposit & Pre-Order Menu).

### Out of Scope / Non-Scope
- QR Ticket Check-In Scanner (`A12` dikerjakan pada [`FE-6.5`](./032-fe-admin-qr-checkin-scanner.md)).

## Target File

- **Create**:
  - `frontend/src/features/admin/walk-in/pages/walk-in-wizard-page.tsx`
  - `frontend/src/features/admin/walk-in/components/walk-in-type-step.tsx`
  - `frontend/src/features/admin/walk-in/components/walk-in-menu-step.tsx`
  - `frontend/src/features/admin/walk-in/components/walk-in-cart-step.tsx`
  - `frontend/src/features/admin/walk-in/components/walk-in-floor-step.tsx`
  - `frontend/src/features/admin/walk-in/components/walk-in-payment-step.tsx`
  - `frontend/src/features/admin/walk-in/__tests__/walk-in-wizard.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/menu` *(dengan `branch_id` cabang staf)*, `GET /api/v1/vouchers`, `POST /api/v1/vouchers/validate` *(dengan `branch_id`)*, `GET /api/v1/floor-plan/availability`, `POST /api/v1/reservations` dengan `source: 'walk_in'` menggunakan **token staf `adminSession`** (atau `POST /api/v1/admin/bookings`; backend wajib menolak `source: 'walk_in'` `403 FORBIDDEN` untuk non-staff), `POST /api/v1/payments`, `GET /api/v1/payments/{id}/status`.
- **Skema DTO & Store Terkait**: `CreateReservationRequestSchema`, `useWalkInStore` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md).
- **Desain `.figcraft`**: `A5`, `A6`, `A7`, `A7b`, `A8–A8c`, `A9–A11`, `AE3` (Walk-in Payment Failed), `AS4–AS6`.
- **Decision Gates**: **`DG-4` [Locked by Owner]** (cakupan Admin v1 `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1).

## Spesifikasi Teknis Detail

1. Multi-step wizard (terkontrol lewat URL `?step=type|menu|cart|floor|payment|done`) menggunakan **`useWalkInStore`** (terisolasi dari customer cart):
   - Step `type` (`A5`): pilih **Table Deposit (`Rp 50.000`)** atau **Pre-Order Menu**.
   - Step `menu` (`A6`, `AS4`) & `cart` (`A7/A7b`, `AS5/AS6`): reuse komponen MenuCard & VoucherCard untuk memilih hidangan & promo walk-in.
   - Step `floor` (`A8–A8c`): input Guest Name, WhatsApp, Party Size + **reuse `InteractiveFloorMap`**, `CalendarPicker`, dan `TimeSlotPicker`.
   - Step `payment` (`A9–A11`, `AE3`): reuse alur Midtrans Payment; kirim `source: 'walk_in'` dengan autentikasi `portal: 'admin'` (`adminSession` Bearer token) pada `CreateReservationRequest` (atau `POST /api/v1/admin/bookings` — kontrak backend menolak `source: 'walk_in'` untuk non-staff). Jika pembayaran gagal → tampilkan `AE3` dengan tombol retry.
2. Setelah pembayaran lunas (`A11`) → reset `useWalkInStore` dan sediakan tombol ke detail booking baru (`/admin/bookings/$bookingCode`).

## Acceptance Criteria

- [ ] State walk-in terisolasi penuh dari `useBookingCartStore`.
- [ ] Staff dapat menyelesaikan kedua jalur (Table Deposit langsung ke `floor`, maupun Pre-Order lewat `menu → cart → floor`).

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/admin/walk-in/__tests__/walk-in-wizard.test.tsx && npm run verify
```

- **Gate Lulus**: Integration test kedua jalur wizard walk-in dan `npm run verify` lulus.
