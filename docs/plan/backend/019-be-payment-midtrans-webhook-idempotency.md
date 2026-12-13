# 019 — [BE-5.2] Webhook Midtrans (`POST /api/v1/payments/midtrans/webhook`) dengan Verifikasi `signature_key` & Idempotency

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-5.2` |
| **Fase** | Fase 5 — Modul Payment Midtrans, Profile, Media S3 & Analytics Admin |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`018-be-payment-midtrans-charge-status.md`](./018-be-payment-midtrans-charge-status.md) (`BE-5.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-2` [Locked]** (Webhook `POST /api/v1/payments/midtrans/webhook`, verifikasi `signature_key` SHA-512, **tanpa `auth:sanctum`**), `Testing` (`E2E-1`, `E2E-2`) |
| **Referensi** | `backend/app/Modules/Payment/`, `backend/app/Modules/Reservation/`, `backend/app/Modules/Voucher/`, [`docs/PRD.md`](../../PRD.md#41-client-portal) |
| **Pasangan Result** | `docs/result/backend/019-be-payment-midtrans-webhook-idempotency.md` |

---

## Tujuan & Konteks Singkat

Mengimplementasikan endpoint server-to-server webhook Midtrans **`POST /api/v1/payments/midtrans/webhook`** (**tanpa middleware `auth:sanctum`**) sesuai keputusan terkunci **`DG-2`**, lengkap dengan verifikasi kriptografis **`signature_key` SHA-512**, pencatatan audit & idempotency (`payment_webhook_logs`), serta pembaruan atomik status `Payment`, `Reservation`, `TableHold`, dan `Voucher.used_count`.

## Scope & Non-Scope

### In Scope
- Migration tabel `payment_webhook_logs`:
  - `id` (UUID PK), `order_id` (`string(64)` indexed), `transaction_id` (`string(100)`, nullable), `transaction_status` (`string(32)`), `status_code` (`string(10)`), `gross_amount` (`string(32)`), `fraud_status` (`string(32)`, nullable), `idempotency_key` (`string(128)` unique), `signature_valid` (`boolean`), `payload` (`json`), `processed_at` (`timestamp`, nullable), timestamps.
- Service `MidtransSignatureVerifier`:
  - Menghitung `hash('sha512', $orderId . $statusCode . $grossAmount . config('services.midtrans.server_key'))` dan membandingkan dengan `signature_key` payload menggunakan **`hash_equals()`** (timing-attack safe).
- Route **`POST /api/v1/payments/midtrans/webhook`** secara eksplisit **bebas dari `auth:sanctum`** (tanpa Bearer token, `throttle:120,1`).
- Action `HandleMidtransWebhookAction` di dalam `DB::transaction(..., 3)` + `Payment::lockForUpdate()` & `Reservation::lockForUpdate()`:
  1. Verifikasi `signature_key`: jika invalid → catat di `payment_webhook_logs` (`signature_valid = false`), log warning, kembalikan **`403 FORBIDDEN`** (`INVALID_SIGNATURE`).
  2. Cek `idempotency_key` (kombinasi `order_id:transaction_status:status_code:transaction_id`): jika sudah pernah diproses → kembalikan `200 OK` secara idempotent tanpa side effect ganda.
  3. Validasi kesesuaian `gross_amount` (integer cast `(int) round((float) $grossAmount) === $payment->amount`) untuk mencegah amount tampering.
  4. Pemetaan status Midtrans → Domain DineBook:
     - `settlement` ATAU (`capture` dengan `fraud_status === 'accept'`):
       - `payment.status = 'paid'`, `paid_at = now()`, `midtrans_transaction_id`.
       - `reservation.payment_status = 'paid'`, `reservation.status = 'upcoming'`, `reservation.payment_method_label = $payment->channel->label()`.
       - Konversi `table_hold` → `converted`.
       - Jika reservasi memakai `voucher_id`, panggil `VoucherServiceInterface::incrementUsage($voucherId)` (hanya sekali saat transisi ke `paid`!).
     - `pending`: tetap `pending`.
     - `expire`: `payment.status = 'expired'`; jika tidak ada payment lain yang `paid`, set `reservation.payment_status = 'expired'`, `reservation.status = 'expired'`, rilis `table_hold`.
     - `cancel` / `deny`: `payment.status = 'cancelled'`; jika reservasi masih `pending_payment`, set `reservation.payment_status = 'cancelled'`, `reservation.status = 'cancelled'`, rilis `table_hold`.
     - `refund` / `partial_refund`: `payment.status = 'refunded'`, `reservation.payment_status = 'refunded'`.
  5. Tolak downgrade ilegal (mis. webhook `expire` terlambat datang setelah status sudah `paid` → tetap `paid`, return `200 OK` dan log info).
- Feature tests lengkap: valid signature `settlement` → `upcoming` + voucher incremented; duplicate webhook `settlement` → voucher hanya bertambah 1x; invalid signature → `403 INVALID_SIGNATURE` tanpa ubah DB; `expire` → `expired` + meja bebas; late `expire` setelah `paid` diabaikan aman.

### Out of Scope / Non-Scope
- Pengiriman email e-ticket pasca-bayar (dapat ditambahkan lewat event listener terpisah tanpa memblokir ACK webhook `200 OK`).

## Target File

- **Create**:
  - `backend/app/Modules/Payment/Database/Migrations/2026_12_23_000009_create_payment_webhook_logs_table.php`
  - `backend/app/Modules/Payment/Infrastructure/Models/PaymentWebhookLog.php`
  - `backend/app/Modules/Payment/Application/Services/MidtransSignatureVerifier.php`
  - `backend/app/Modules/Payment/Application/Actions/HandleMidtransWebhookAction.php`
  - `backend/app/Modules/Payment/Infrastructure/Http/Controllers/MidtransWebhookController.php`
  - `backend/app/Modules/Payment/Infrastructure/Http/Requests/MidtransWebhookRequest.php`
  - `backend/tests/Feature/Payment/MidtransWebhookTest.php`
- **Modify**:
  - `backend/app/Modules/Payment/Infrastructure/Routes/payments.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `POST /api/v1/payments/midtrans/webhook` *(**TANPA `auth:sanctum`**, `throttle:120,1`)*
  - Request payload standar Midtrans JSON: `{ order_id, status_code, gross_amount, signature_key, transaction_status, transaction_id, payment_type, fraud_status? }`.
  - Response: `200 OK` `{ status: "success", message: "Webhook processed", data: { order_id, payment_status, reservation_status } }` (atau `403` `INVALID_SIGNATURE`).
- **Keamanan**:
  - Wajib `hash_equals()` untuk perbandingan `signature_key`.
  - Wajib cek `gross_amount` vs `payment.amount` di DB.
  - Tidak pernah memerlukan sesi user / Sanctum token.

## Spesifikasi Teknis Detail

1. Buat `MidtransSignatureVerifier::verify(string $orderId, string $statusCode, string $grossAmount, string $signatureKey): bool`.
2. Pastikan `MidtransWebhookRequest` tidak mengonversi `gross_amount` dari string (Midtrans menandatangani literal string mis. `"50000.00"` — pertahankan string asli untuk hash SHA-512!).
3. Gunakan `lockForUpdate()` pada `Payment` dan `Reservation` di dalam `DB::transaction()`.
4. Pastikan voucher `used_count` hanya bertambah saat transisi `payment.status !== 'paid'` → `'paid'`.

## Acceptance Criteria

- [ ] Request tanpa Bearer token dengan `signature_key` SHA-512 valid dan `transaction_status = 'settlement'` mengubah `payment` → `paid`, `reservation` → `upcoming`, dan menaikkan `voucher.used_count` tepat 1x.
- [ ] Pengiriman ulang payload webhook `settlement` identik mengembalikan `200 OK` tanpa menaikkan `voucher.used_count` lagi.
- [ ] Request dengan `signature_key` tidak valid ditolak `403 FORBIDDEN` (`INVALID_SIGNATURE`) dan tidak mengubah status payment/reservation.
- [ ] Webhook `expire` menandai payment & reservation `expired` serta membuat meja kembali `available`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="MidtransWebhookTest|PaymentChargeAndStatusTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test signature, idempotency, state transition, & voucher increment hijau; PHPStan Level 8 0 error; Pint 0 diff.
