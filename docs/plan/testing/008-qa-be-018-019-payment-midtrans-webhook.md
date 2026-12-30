# 008 — [TEST-008] QA Backend Payment Midtrans Charge & Webhook Idempotency (`BE-018`–`BE-019`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-008` (`008-qa-be-018-019-payment-midtrans-webhook`) |
| **Domain** | `Testing` (QA Backend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan BE** | [`018-be-payment-midtrans-charge-status.md`](../backend/018-be-payment-midtrans-charge-status.md), [`019-be-payment-midtrans-webhook-idempotency.md`](../backend/019-be-payment-midtrans-webhook-idempotency.md) |
| **Referensi Plan FE Terkait** | [`023-fe-midtrans-checkout-instructions.md`](../frontend/023-fe-midtrans-checkout-instructions.md), [`024-fe-payment-confirmed-eticket-lookup.md`](../frontend/024-fe-payment-confirmed-eticket-lookup.md) |
| **Standar Acuan** | [`../backend/README.md`](../backend/README.md), [`../README.md`](../README.md) (`DG-2`) |
| **Target Result** | `docs/result/testing/008-qa-be-018-019-payment-midtrans-webhook.md` |

---

## Tujuan & Referensi

Memverifikasi integrasi pembayaran Midtrans pada [`BE-018`](../backend/018-be-payment-midtrans-charge-status.md) dan [`BE-019`](../backend/019-be-payment-midtrans-webhook-idempotency.md): pembuatan transaksi untuk 11 kanal pembayaran (`POST /api/v1/payments`), polling status (`GET /api/v1/payments/{id}/status`), serta webhook `POST /api/v1/payments/midtrans/webhook` dengan verifikasi `signature_key` SHA-512, tanpa `auth:sanctum`/CSRF, dan bersifat idempotent.

## Prasyarat / Environment

- Implementasi `BE-018`–`BE-019` selesai dengan HTTP client Midtrans yang dapat di-mock/fake pada PHPUnit.
- Konfigurasi test memakai dummy `MIDTRANS_SERVER_KEY` (dilarang menggunakan server key asli).

## Skenario Uji

### 1. Happy Path
- `POST /api/v1/payments` untuk reservasi `pending_payment` pada 11 kanal (`PaymentChannelEnum`: VA, QRIS, e-wallet, dll.) mengembalikan `PaymentInstructionResponse` lengkap (`payment_id`, `order_id`, instruksi bayar, `expires_at`).
- `GET /api/v1/payments/{id}/status` mengembalikan `PaymentStatusResponse` yang selaras dengan status pembayaran dan status reservasi.
- `POST /api/v1/payments/midtrans/webhook` dengan `signature_key` SHA-512 valid dan `transaction_status: 'settlement'` / `'capture'` memperbarui `payment.status` menjadi lunas dan `reservation.status` dari `pending_payment` → `upcoming`.
- Webhook dengan `transaction_status: 'expire'` / `'cancel'` / `'deny'` memperbarui status reservasi menjadi `expired`/`cancelled` dan melepas meja.

### 2. Edge & Error Path
- **Idempotency**: Pengiriman webhook `settlement` yang sama berulang kali (2x–3x) mengembalikan `200 OK` tanpa memicu transisi ganda, duplikasi record, atau korupsi data.
- Out-of-order webhook (mis. `pending` datang setelah `settlement`) tidak men-downgrade status reservasi yang sudah `upcoming`.
- Pembuatan pembayaran untuk reservasi yang sudah `expired`/`cancelled`/`upcoming` ditolak dengan error bisnis yang jelas.

### 3. Security & Signature Verification
- `POST /api/v1/payments/midtrans/webhook` dapat diakses tanpa `auth:sanctum` dan bebas CSRF, tetapi **wajib menolak** (`401`/`403`) payload dengan `signature_key` invalid atau dimodifikasi (`order_id`, `status_code`, `gross_amount` di-tamper) menggunakan perbandingan timing-safe `hash_equals()`.
- `POST /api/v1/payments` dan `GET /api/v1/payments/{id}/status` memverifikasi kepemilikan melalui `ReservationAccessAuthorizer` (menolak user/guest lain dengan `401`/`403`).

## Perintah Verifikasi

```bash
cd backend
php artisan test --filter="Payment|Midtrans|Webhook"
./vendor/bin/pint --test
./vendor/bin/phpstan analyse --configuration=phpstan.neon
```

## Acceptance Criteria

- [ ] 11 kanal `PaymentChannelEnum` dan kontrak `PaymentInstructionResponse` / `PaymentStatusResponse` terverifikasi sesuai DTO.
- [ ] Verifikasi `signature_key` SHA-512 (`hash_equals`) pada webhook menolak payload tampered dan meloloskan payload valid tanpa `auth:sanctum`.
- [ ] Webhook terbukti 100% idempotent terhadap replay dan aman terhadap out-of-order event.
- [ ] `ReservationAccessAuthorizer` melindungi endpoint `POST /payments` dan `GET /payments/{id}/status` dari akses lintas pengguna.
- [ ] PHPUnit, Laravel Pint (`--test`), dan PHPStan Level 8 lulus 100%.
