# 004 — [TEST-004] QA Backend Auth OTP Email-First & WhatsApp Plug-in (`BE-006`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-004` (`004-qa-be-006-auth-otp`) |
| **Domain** | `Testing` (QA Backend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan BE** | [`006-be-auth-otp-email-first-whatsapp-plugin.md`](../backend/006-be-auth-otp-email-first-whatsapp-plugin.md) (`BE-1.2`) |
| **Referensi Plan FE Terkait** | [`025-fe-customer-auth-flows.md`](../frontend/025-fe-customer-auth-flows.md) (`FE-5.3`) |
| **Standar Acuan** | [`../backend/README.md`](../backend/README.md), [`../README.md`](../README.md) (`DG-3` Locked — Opsi A) |
| **Target Result** | `docs/result/testing/004-qa-be-006-auth-otp.md` |

---

## Tujuan & Referensi

Memverifikasi implementasi kontrak OTP 6-digit penuh (`POST /api/v1/auth/otp/send`, `POST /api/v1/auth/otp/verify`, `POST /api/v1/auth/password/reset-otp`) di balik `OtpDeliveryChannelInterface` sesuai [`006-be-auth-otp-email-first-whatsapp-plugin.md`](../backend/006-be-auth-otp-email-first-whatsapp-plugin.md) (`DG-3` Opsi A). Fokus verifikasi meliputi pengiriman default via Email (Mailpit/SMTP), kesiapan driver plug-in WhatsApp melalui feature flag `whatsapp_otp`, penyimpanan hash OTP di Redis dengan TTL 5 menit, single-use enforcement, dan rate limit ketat (`429 RATE_LIMITED`).

## Prasyarat / Environment

- Implementasi [`BE-006`](../backend/006-be-auth-otp-email-first-whatsapp-plugin.md) selesai dan seluruh migrasi/konfigurasi Redis serta Mailpit tersedia.
- Environment test PHP 8.3/8.4 + PHPUnit, Redis (atau cache driver array/redis test), Laravel Pint, dan PHPStan Level 8 aktif.
- Tidak ada kredensial/API key produksi di file `.env` test (gunakan driver fake/Mailpit).

## Skenario Uji

### 1. Happy Path
- `POST /api/v1/auth/otp/send` dengan `identifier` (email atau nomor WhatsApp terdaftar) dan `purpose: 'reset_password'` atau `'verify_phone'` mengembalikan `200 OK` dalam envelope `ApiResponse`, mengirim kode OTP 6-digit via `EmailOtpDeliveryChannel`, dan menyimpan hash OTP di Redis dengan TTL 5 menit.
- `POST /api/v1/auth/otp/verify` dengan kode OTP valid mengembalikan `200 OK` (`verified: true`, plus `reset_token` berumur pendek khusus `purpose: 'reset_password'`) dan langsung menghapus OTP dari Redis (single-use).
- `POST /api/v1/auth/password/reset-otp` dengan `reset_token` valid + `password` + `password_confirmation` berhasil memperbarui hash password, mencabut `reset_token`, dan user dapat login dengan password baru.
- Pengujian binding `OtpDeliveryChannelInterface` ketika `OTP_DELIVERY_CHANNEL=whatsapp` dan `featureEnabled('whatsapp_otp') === true` meresolve ke `WhatsAppOtpDeliveryChannel` tanpa mengubah kontrak API.

### 2. Edge & Error Path
- OTP kedaluwarsa (> 5 menit) atau salah digit mengembalikan `422 VALIDATION_ERROR` dengan `errors` berupa JSON object `{}` (bukan `[]`).
- Pemakaian ulang OTP yang sudah pernah diverifikasi (replay) ditolak.
- Pemakaian ulang `reset_token` setelah password direset ditolak.
- Payload invalid (`purpose` tidak dikenal, `otp_code` bukan 6 digit numerik, `password_confirmation` tidak cocok) mengembalikan `422 VALIDATION_ERROR`.

### 3. Security, RBAC & Rate Limiting
- Rate limit ketat pada `POST /api/v1/auth/otp/send` (cooldown resend & batas percobaan per identifier/IP) dan `POST /api/v1/auth/otp/verify` (brute-force protection) mengembalikan `429 RATE_LIMITED` dengan envelope `ApiErrorSchema` dan header `Retry-After`.
- Kode OTP tidak tersimpan dalam plaintext di database/Redis dan tidak bocor di response API maupun log produksi (`APP_DEBUG=false`).
- Tidak ada user enumeration yang membocorkan data sensitif pada `otp/send`.

## Perintah Verifikasi

```bash
cd backend
php artisan test --filter=Otp
./vendor/bin/pint --test
./vendor/bin/phpstan analyse --configuration=phpstan.neon
php artisan route:list --path=api/v1/auth
```

## Acceptance Criteria

- [ ] Seluruh 3 endpoint OTP (`/api/v1/auth/otp/send`, `/api/v1/auth/otp/verify`, `/api/v1/auth/password/reset-otp`) terdaftar dan mengembalikan envelope `ApiResponse` `snake_case`.
- [ ] OTP 6-digit tersimpan ter-hash di Redis dengan TTL 5 menit, bersifat single-use, dan terkirim melalui `EmailOtpDeliveryChannel` pada konfigurasi default v1.
- [ ] Rate limit (`429 RATE_LIMITED`) terverifikasi aktif untuk resend cooldown dan proteksi brute-force verifikasi OTP.
- [ ] Abstraksi `OtpDeliveryChannelInterface` + stub/driver `WhatsAppOtpDeliveryChannel` terverifikasi dapat di-switch melalui konfigurasi `.env` / feature flag `whatsapp_otp`.
- [ ] PHPUnit OTP suite, Laravel Pint (`--test`), dan PHPStan Level 8 lulus 100% tanpa blocker/major.
