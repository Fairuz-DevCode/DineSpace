# 024 — [FE-5.2] Payment Confirmed, Digital E-Ticket Receipt & Guest Lookup (`M12`, `M13`, `E6`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-5.2` |
| **Fase** | Fase 5 — Checkout Midtrans, Customer Auth & Self-Service Management |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`023-fe-midtrans-checkout-instructions.md`](./023-fe-midtrans-checkout-instructions.md) (`FE-5.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`POST /reservations/lookup`, `GET /reservations/:code` — mock dulu) |
| **Referensi** | `.figcraft` `M12`, `M13`, `E6` (Booking Not Found), `DigitalReceiptTicketCard`, [`docs/PRD.md` (ADR-0003)](../../PRD.md#adr-0003-hybrid-guest-booking-with-sanctum-auth), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/024-fe-payment-confirmed-eticket-lookup.md` |

---

## Tujuan & Konteks Singkat

Menyelesaikan fase pasca-pembayaran customer berupa layar Konfirmasi Pembayaran (`M12`), kartu Digital E-Ticket QR (`M13`/`M15`) yang mendukung cetak bersih (`@media print`), serta formulir **Guest Lookup** (`booking_code + email/WhatsApp`) sesuai ADR-0003 lengkap dengan error state `E6` bila reservasi tidak ditemukan.

## Scope & Non-Scope

### In Scope
- API & hooks reservasi (`reservation.api.ts`, `use-reservations.ts`).
- Komponen `DigitalETicketCard`, `GuestLookupForm`, `PaymentConfirmedPage` (`M12`), dan `BookingDetailPage` (`M13`/`M15`).
- Styling `@media print` agar cetak/simpan bukti hanya menampilkan tiket bersih tanpa navigasi.
- Component tests `digital-eticket.test.tsx` & `guest-lookup.test.tsx`.

### Out of Scope / Non-Scope
- Daftar riwayat booking ber-tab (`M14–M14e`), Cancel (`M15b`), dan Reschedule (`M16–M17`) (dikerjakan pada [`FE-5.4`](./026-fe-booking-history-cancel-reschedule.md)).

## Target File

- **Create**:
  - `frontend/src/features/reservations/api/reservation.api.ts`
  - `frontend/src/features/reservations/hooks/use-reservations.ts`
  - `frontend/src/features/reservations/components/digital-eticket-card.tsx`
  - `frontend/src/features/reservations/components/guest-lookup-form.tsx`
  - `frontend/src/features/reservations/pages/payment-confirmed-page.tsx`
  - `frontend/src/features/reservations/pages/booking-detail-page.tsx`
  - `frontend/src/features/reservations/__tests__/digital-eticket.test.tsx`
  - `frontend/src/features/reservations/__tests__/guest-lookup.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `POST /api/v1/reservations/lookup` *(mengembalikan `GuestLookupResponse` berisi `reservation` + short-lived `guest_access_token`)*, `GET /api/v1/reservations/{code}` *(wajib menyertakan sesi Customer pemilik, atau verifikasi `contact` / `guest_access_token` via header `X-Guest-Access-Token` atau query)*.
- **Skema DTO Terkait**: `ReservationDetailSchema`, `GuestLookupRequestSchema`, **`GuestLookupResponseSchema`**, `GuestVerificationQuerySchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security).
- **Desain `.figcraft`**: `M12`, `M13`, `E6` (Booking Not Found), `DigitalReceiptTicketCard` (dashed divider + QR code `qrcode.react` + booking code monospace `DB-2026-8412`).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. `PaymentConfirmedPage` (`M12`): animasi sukses ringan, ringkasan booking code (`DB-2026-8412` monospace), CTA "Lihat E-Ticket" (`/bookings/$bookingCode`) & "Kembali ke Beranda".
2. `DigitalETicketCard` (`M13`/`M15`): desain tiket berlubang/dashed divider, kode QR via `qrcode.react` (`qr_payload`), status badge, cabang, tanggal/jam, meja & area, jumlah tamu, daftar pre-order, dietary/kitchen notes, rincian harga, serta tombol "Cetak / Simpan Bukti" (`window.print()` dengan `@media print` styling rapi).
3. `GuestLookupForm` (`M13` + `E6`): input `Booking Code` (`DB-2026-8412`) + `Email atau WhatsApp` (ADR-0003). Saat `POST /api/v1/reservations/lookup` sukses, simpan `guest_access_token` (short-lived, di `sessionStorage` / memory per booking code) untuk diteruskan pada header `X-Guest-Access-Token` saat membuka `GET /api/v1/reservations/{code}` maupun flow cancel/reschedule. Jika tidak ditemukan (`404`), tampilkan `ErrorState` `E6` ("Booking Tidak Ditemukan") dengan saran cek kembali kode/kontak.

## Acceptance Criteria

- [ ] Guest tanpa login dapat mencari dan membuka E-Ticket lewat kode booking + email/WhatsApp.
- [ ] Tampilan `@media print` menyembunyikan sidebar/bottom nav dan hanya mencetak tiket bersih.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/reservations/__tests__/digital-eticket.test.tsx src/features/reservations/__tests__/guest-lookup.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `digital-eticket.test.tsx` & `guest-lookup.test.tsx` serta `npm run verify` lulus.
