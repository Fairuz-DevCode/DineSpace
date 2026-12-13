# 018 — [BE-5.1] Modul `Payment` & Midtrans Core/Snap Charge (`POST /payments`, `GET /payments/:id/status`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-5.1` |
| **Fase** | Fase 5 — Modul Payment Midtrans, Profile, Media S3 & Analytics Admin |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`014-be-reservation-core-creation-walkin-authz.md`](./014-be-reservation-core-creation-walkin-authz.md) (`BE-4.1`), [`015-be-reservation-history-guest-lookup-access-token.md`](./015-be-reservation-history-guest-lookup-access-token.md) (`BE-4.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-2` [Locked]** (Midtrans 11 kanal & hold expiry 15 menit), `Frontend` (`FE-1.3` `payment.schema.ts`, `FE-5.1` `M10–M11c`, `FE-6.4` `A9–A11`) |
| **Referensi** | `backend/config/services.php`, `backend/.env.example`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#g-paymentschemats-locked--status-polling--midtrans-webhook) |
| **Pasangan Result** | `docs/result/backend/018-be-payment-midtrans-charge-status.md` |

---

## Tujuan & Konteks Singkat

Membangun modul domain **`Payment`** dengan integrasi **Midtrans Sandbox/Production** melalui abstraksi `MidtransGatewayInterface` untuk mendukung seluruh 11 kanal pembayaran `.figcraft` (6 Bank VA, GoPay/ShopeePay/QRIS, Akulaku/Kredivo), beserta endpoint `POST /api/v1/payments` dan `GET /api/v1/payments/{id}/status`.

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/Payment/` + registrasi `PaymentModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
- Konfigurasi `midtrans` di `backend/config/services.php` (`driver`: `midtrans|fake`, `server_key`, `client_key`, `is_production`, `core_api_url`, `snap_api_url`) dan penambahan variabel `MIDTRANS_*` ke `backend/.env.example`.
- PHP 8.3 Backed Enums:
  - `PaymentChannel`: `bca_va`, `bni_va`, `bri_va`, `mandiri_bill`, `permata_va`, `cimb_va`, `gopay`, `shopeepay`, `qris`, `akulaku`, `kredivo` (helper `label()` dan `methodGroup()`).
  - `PaymentMethodGroup`: `virtual_account`, `ewallet_qris`, `paylater`.
- Migration tabel `payments`:
  - `id` (UUID PK), `reservation_id` (UUID FK → `reservations.id`), `order_id` (`string(64)` unique — format `{booking_code}` atau `{booking_code}-{attempt}`), `channel` (`varchar(32)`), `method_group` (`varchar(32)`), `amount` (`unsignedInteger` IDR), `status` (`varchar(20)` — `pending|paid|expired|cancelled|refunded`), `midtrans_transaction_id` (`string(100)`, nullable), `va_number` (`string(64)`, nullable), `va_account_name` (`string(120)`, nullable), `qris_string` (`text`, nullable), `qris_nmid` (`string(64)`, nullable), `deeplink_url` (`string(500)`, nullable), `snap_token` (`string(255)`, nullable), `instructions` (`json`), `raw_response` (`json`, nullable), `expires_at` (`timestamp`), `paid_at` (`timestamp`, nullable), timestamps; index `(reservation_id, status)`.
- Abstraksi **`MidtransGatewayInterface`**:
  - `MidtransHttpGateway`: memanggil Midtrans Core API (`/v2/charge` & `/v2/{order_id}/status`) dengan Basic Auth `base64(server_key + ':')`, menyetel `custom_expiry` selaras sisa waktu `hold_expires_at` reservasi, dan memetakan payload 11 kanal (bank_transfer VA, echannel Mandiri, gopay/shopeepay/qris, akulaku/kredivo) ke `PaymentInstructionDTO`.
  - `FakeMidtransGateway`: driver deterministik untuk local dev offline & PHPUnit test yang menghasilkan nomor VA / QRIS string / deeplink realistis tanpa call jaringan eksternal.
- 2 Endpoint terproteksi **`ReservationAccessAuthorizer`** (Customer owner, `X-Guest-Access-Token`, atau Staff untuk `walk_in`):
  - `POST /api/v1/payments`: menerima `{ reservation_id, channel }`.
    - Cek status reservasi `pending_payment` dan `hold_expires_at > now()`. Bila sudah expired → `410` / `422` (`HOLD_EXPIRED`, untuk layar `E1`).
    - Idempotent: jika sudah ada payment `pending` dengan `channel` sama yang belum expired untuk reservasi ini, kembalikan payment tersebut tanpa men-charge ulang ke Midtrans.
    - Jika kanal berubah, batalkan/mark `cancelled` payment pending sebelumnya dan buat `order_id` baru (`{booking_code}-{attempt}`).
    - Kembalikan `201 Created` (atau `200` bila idempotent hit) dengan `PaymentInstructionResponse`.
  - `GET /api/v1/payments/{id}/status`: mengembalikan `PaymentInstructionResponse` terbaru (bila masih `pending` dan lewat `expires_at`, otomatis sinkronkan status `expired`).

### Out of Scope / Non-Scope
- Endpoint webhook Midtrans (`POST /api/v1/payments/midtrans/webhook`) — dikerjakan pada [`BE-5.2`](./019-be-payment-midtrans-webhook-idempotency.md).

## Target File

- **Create**:
  - `backend/app/Modules/Payment/Domain/Enums/PaymentChannel.php`
  - `backend/app/Modules/Payment/Domain/Enums/PaymentMethodGroup.php`
  - `backend/app/Modules/Payment/Database/Migrations/2026_12_23_000008_create_payments_table.php`
  - `backend/app/Modules/Payment/Database/Factories/PaymentFactory.php`
  - `backend/app/Modules/Payment/Infrastructure/Models/Payment.php`
  - `backend/app/Modules/Payment/Application/Contracts/MidtransGatewayInterface.php`
  - `backend/app/Modules/Payment/Application/DTO/GatewayChargeResult.php`
  - `backend/app/Modules/Payment/Infrastructure/Gateways/MidtransHttpGateway.php`
  - `backend/app/Modules/Payment/Infrastructure/Gateways/FakeMidtransGateway.php`
  - `backend/app/Modules/Payment/Application/Actions/CreatePaymentAction.php`
  - `backend/app/Modules/Payment/Application/Actions/GetPaymentStatusAction.php`
  - `backend/app/Modules/Payment/Infrastructure/Http/Controllers/PaymentController.php`
  - `backend/app/Modules/Payment/Infrastructure/Http/Requests/CreatePaymentRequest.php`
  - `backend/app/Modules/Payment/Infrastructure/Http/Resources/PaymentInstructionResource.php`
  - `backend/app/Modules/Payment/Infrastructure/Providers/PaymentModuleServiceProvider.php`
  - `backend/app/Modules/Payment/Infrastructure/Routes/payments.php`
  - `backend/tests/Feature/Payment/PaymentChargeAndStatusTest.php`
- **Modify**:
  - `backend/config/services.php`
  - `backend/.env.example`
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`

## Kontrak Data, API & Keamanan

- **Endpoint API (`ReservationAccessAuthorizer`)**:
  - `POST /api/v1/payments` (`throttle:20,1`)
  - `GET /api/v1/payments/{id}/status` (`throttle:60,1`)
- **Kontrak `PaymentInstructionResource`**: Memetakan seluruh 15 field `PaymentInstructionResponseSchema` (`payment_id`, `order_id`, `channel`, `channel_label`, `method_group`, `amount`, `status`, `expires_at`, `va_number`, `va_account_name`, `qris_string`, `qris_nmid`, `deeplink_url`, `snap_token`, `instructions[]`).
- **Keamanan**:
  - Jumlah bayar (`amount`) **selalu** dibaca dari `$reservation->total_amount` di database, bukan dari input request.
  - `MIDTRANS_SERVER_KEY` hanya dipakai di server backend dan tidak pernah terekspos ke response maupun log plaintext.
  - Otorisasi via `ReservationAccessAuthorizer` mencegah pihak ketiga memicu charge atau mengintip status pembayaran reservasi orang lain.

## Spesifikasi Teknis Detail

1. Implementasikan mapping 11 kanal pada `MidtransHttpGateway` (menggunakan `Illuminate\Support\Facades\Http` dengan timeout 15 detik + `Http::fake()` test coverage).
2. Bind `MidtransGatewayInterface` di `PaymentModuleServiceProvider` memilih `FakeMidtransGateway` saat `config('services.midtrans.driver') === 'fake'` dan `MidtransHttpGateway` saat `'midtrans'`.
3. Pastikan `expires_at` pada payment tidak pernah melebihi `$reservation->hold_expires_at` agar konsisten dengan countdown 15 menit (`DG-2`).
4. Tulis feature test mencakup charge VA (`bca_va`), QRIS (`qris`), PayLater (`kredivo`), idempotent retry kanal sama, switch kanal, hold expired (`HOLD_EXPIRED`), dan penolakan tanpa `X-Guest-Access-Token` / owner token (`403`).

## Acceptance Criteria

- [ ] `POST /api/v1/payments` mendukung seluruh 11 kanal `PaymentChannelEnum` dan mengembalikan `PaymentInstructionResponse` sesuai kontrak.
- [ ] Reservasi yang melewati `hold_expires_at` ditolak dengan error code `HOLD_EXPIRED`.
- [ ] `Http::fake()` test memverifikasi format payload request ke Midtrans Core API dan parsing responsenya.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="PaymentChargeAndStatusTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test charge 11 kanal, idempotency, & authz hijau; PHPStan Level 8 0 error; Pint 0 diff.
