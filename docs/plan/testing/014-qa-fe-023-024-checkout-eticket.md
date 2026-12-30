# 014 — [TEST-014] QA Frontend Midtrans Checkout & Digital E-Ticket (`FE-023`–`FE-024`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-014` (`014-qa-fe-023-024-checkout-eticket`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`023-fe-midtrans-checkout-instructions.md`](../frontend/023-fe-midtrans-checkout-instructions.md), [`024-fe-payment-confirmed-eticket-lookup.md`](../frontend/024-fe-payment-confirmed-eticket-lookup.md) |
| **Referensi Plan BE Terkait** | [`015-be-reservation-history-guest-lookup-access-token.md`](../backend/015-be-reservation-history-guest-lookup-access-token.md), [`018-be-payment-midtrans-charge-status.md`](../backend/018-be-payment-midtrans-charge-status.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`DG-2`, `M10–M13`, `E1–E2`, `E6`) |
| **Target Result** | `docs/result/testing/014-qa-fe-023-024-checkout-eticket.md` |

---

## Tujuan & Referensi

Memverifikasi alur pembayaran Midtrans dan penerbitan E-Ticket pada [`FE-023`](../frontend/023-fe-midtrans-checkout-instructions.md) dan [`FE-024`](../frontend/024-fe-payment-confirmed-eticket-lookup.md): pemilihan 11 kanal pembayaran Midtrans (`M10–M11c`), tampilan instruksi bayar + polling status + countdown hold **15 menit** (`DG-2`), layar Payment Confirmed (`M12`), Digital E-Ticket QR (`M13`), serta Guest Lookup (`DB-code + contact`).

## Prasyarat / Environment

- Implementasi `FE-023`–`FE-024` selesai.
- Gate `cd frontend && npm run verify` siap dijalankan.

## Skenario Uji

### 1. Happy Path
- **Midtrans Checkout (`FE-023`)**: Memilih salah satu dari 11 kanal pembayaran (VA, QRIS, e-wallet, dll.) memanggil `POST /api/v1/payments`, menampilkan instruksi spesifik kanal (nomor VA + copy button, QRIS, atau deeplink), dan melakukan polling `GET /api/v1/payments/{id}/status`.
- **Confirmed & E-Ticket (`FE-024`)**: Saat status pembayaran lunas (`upcoming`), UI beralih ke `M12` (Payment Confirmed) dan menampilkan Digital E-Ticket (`M13`) dengan QR Code (`qrcode.react`), `booking_code`, detail meja/cabang, serta tombol unduh/bagikan.
- **Guest Lookup**: Tamu non-login dapat mencari reservasi via `booking_code + contact` (`POST /api/v1/reservations/lookup`), menyimpan `guest_access_token`, dan membuka E-Ticket.

### 2. Edge & Error Path
- **Hold Expired (`E1`)**: Ketika timer 15 menit habis sebelum pembayaran selesai, UI menampilkan layar `E1` dengan copy konsisten **15 menit** (`DG-2`) dan CTA untuk memilih meja ulang.
- **Payment Failed (`E2`)**: Kegagalan pembayaran menampilkan layar `E2` dengan opsi ganti metode pembayaran.
- **Booking Not Found (`E6`)**: Pencarian Guest Lookup dengan kode/kontak salah menampilkan state `E6` yang informatif.

### 3. Security & A11y
- `guest_access_token` tidak diekspos di URL query string (dikirim melalui header `X-Guest-Access-Token`).
- Tombol copy nomor VA/kode booking memberikan umpan balik visual & `aria-live="polite"`.

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] 11 kanal pembayaran Midtrans, copy-to-clipboard, countdown **15 menit**, dan polling status (`M10–M11c`) berfungsi sesuai kontrak.
- [ ] Layar `M12`, Digital E-Ticket QR (`M13`), dan Guest Lookup terverifikasi.
- [ ] Seluruh error state (`E1` Hold Expired, `E2` Payment Failed, `E6` Lookup Not Found) tampil dengan copy konsisten `DG-2`.
- [ ] `cd frontend && npm run verify` lulus 100%.
