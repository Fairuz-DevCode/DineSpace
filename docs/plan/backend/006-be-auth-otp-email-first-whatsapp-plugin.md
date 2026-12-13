# 006 — [BE-1.2] Auth OTP 6-Digit Email-First (`OtpDeliveryChannelInterface`) & Plug-in WhatsApp (`DG-3`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-1.2` |
| **Fase** | Fase 1 — Refactor Auth Eksisting & Auth OTP 6-Digit Email-First |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`001-be-feature-flags.md`](./001-be-feature-flags.md) (`BE-0.1`), [`005-be-auth-refactor-envelope-snake-case-identifier.md`](./005-be-auth-refactor-envelope-snake-case-identifier.md) (`BE-1.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-3` [Locked]** (Email-first via Mailpit/SMTP + WhatsApp plug-in di balik `featureEnabled('whatsapp_otp')`), `Frontend` (`FE-5.3` `M7c`, `M8`, `M9`) |
| **Referensi** | `backend/app/Modules/Auth/`, `docker/docker-compose.yml` (`mailpit`), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#b-authschemats-locked--dg-3-opsi-a) |
| **Pasangan Result** | `docs/result/backend/006-be-auth-otp-email-first-whatsapp-plugin.md` |

---

## Tujuan & Konteks Singkat

Mengimplementasikan alur verifikasi **OTP 6-digit** untuk reset password dan verifikasi akun sesuai keputusan terkunci **`DG-3`**: pengiriman default **Email-first** (melalui Laravel Mail / Mailpit SMTP) menggunakan kontrak `OtpDeliveryChannelInterface`, dengan plug-in `WhatsAppOtpDeliveryChannel` yang siap diaktifkan di balik `featureEnabled('whatsapp_otp')`.

## Scope & Non-Scope

### In Scope
- Migration tabel `auth_otps` (`id` UUID PK, `user_id` nullable FK, `identifier` string indexed, `channel` enum `email|whatsapp`, `purpose` varchar `reset_password|verify_phone`, `code_hash` string, `attempts` unsignedTinyInteger default 0, `max_attempts` unsignedTinyInteger default 5, `expires_at` timestamp, `verified_at` timestamp nullable, `reset_token_hash` string nullable, `reset_token_expires_at` timestamp nullable, `consumed_at` timestamp nullable, timestamps).
- Kontrak `OtpDeliveryChannelInterface` (`send(string $recipient, string $code, string $purpose, int $ttlMinutes): void`, `channelName(): string`) + resolver `OtpChannelResolver`:
  - `EmailOtpDeliveryChannel`: mengirim email kode OTP 6-digit via `OtpCodeMail` (Laravel Mailable, langsung terlihat di Mailpit `:8025` saat dev/testing).
  - `WhatsAppOtpDeliveryChannel`: plug-in adapter (membaca `config('services.whatsapp.*')`, fallback log driver saat dev) yang **hanya** dipilih bila `featureEnabled('whatsapp_otp') === true`.
  - Bila `identifier` berupa nomor WhatsApp sementara `featureEnabled('whatsapp_otp') === false`, resolver otomatis mengirim OTP ke alamat `email` milik user terdaftar (Email-first fallback) dan memberi tahu channel pengiriman yang dipakai pada metadata respons (masked email).
- 3 Endpoint baru di `app/Modules/Auth/Infrastructure/Routes/auth.php`:
  - `POST /api/v1/auth/otp/send` (`throttle:3,5`)
  - `POST /api/v1/auth/otp/verify` (`throttle:5,5`)
  - `POST /api/v1/auth/password/reset-otp` (`throttle:5,15`)
- Unit & Feature tests dengan `Mail::fake()` memverifikasi pengiriman email OTP, validasi 6-digit, expired OTP, max attempts lockout, reset password + revoke token lama, serta toggle `featureEnabled('whatsapp_otp')`.

### Out of Scope / Non-Scope
- Integrasi vendor WhatsApp Business API produksi (seperti Fonnte/Wablas/Meta Cloud API — cukup sediakan adapter interface & konfigurasi `services.whatsapp` agar plug-and-play).

## Target File

- **Create**:
  - `backend/app/Modules/Auth/Database/Migrations/2026_12_23_000002_create_auth_otps_table.php`
  - `backend/app/Modules/Auth/Domain/Enums/OtpPurpose.php`
  - `backend/app/Modules/Auth/Infrastructure/Models/AuthOtp.php`
  - `backend/app/Modules/Auth/Application/Contracts/OtpDeliveryChannelInterface.php`
  - `backend/app/Modules/Auth/Infrastructure/Channels/EmailOtpDeliveryChannel.php`
  - `backend/app/Modules/Auth/Infrastructure/Channels/WhatsAppOtpDeliveryChannel.php`
  - `backend/app/Modules/Auth/Application/Services/OtpService.php`
  - `backend/app/Modules/Auth/Infrastructure/Mail/OtpCodeMail.php`
  - `backend/app/Modules/Auth/Infrastructure/Http/Controllers/OtpAuthController.php`
  - `backend/app/Modules/Auth/Infrastructure/Http/Requests/SendOtpRequest.php`
  - `backend/app/Modules/Auth/Infrastructure/Http/Requests/VerifyOtpRequest.php`
  - `backend/app/Modules/Auth/Infrastructure/Http/Requests/ResetPasswordWithOtpRequest.php`
  - `backend/tests/Feature/Auth/OtpAuthFlowTest.php`
- **Modify**:
  - `backend/app/Modules/Auth/Infrastructure/Providers/AuthModuleServiceProvider.php`
  - `backend/app/Modules/Auth/Infrastructure/Routes/auth.php`
  - `backend/config/services.php` *(tambah block `whatsapp`)*
  - `backend/.env.example`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `POST /api/v1/auth/otp/send`: Request `{ identifier, purpose: "reset_password" | "verify_phone" }` → Response `200`: `{ status: "success", message, data: { channel: "email"|"whatsapp", expires_in_seconds: 300, resend_cooldown_seconds: 60 } }`.
  - `POST /api/v1/auth/otp/verify`: Request `{ identifier, otp_code: "123456", purpose }` → Response `200`: `{ status: "success", message, data: { verified: true, reset_token: "..." | null } }`.
  - `POST /api/v1/auth/password/reset-otp`: Request `{ reset_token, password, password_confirmation }` → Response `200`: `{ status: "success", message: "Password has been reset successfully", data: null }`.
- **Keamanan**:
  - Kode OTP dihasilkan dengan `random_int(0, 999999)` zero-padded 6 digit, disimpan dalam bentuk hash (`Hash::make`), **tidak pernah** disimpan plaintext maupun dikembalikan pada response API.
  - TTL OTP: **5 menit** (`300` detik); max **5 percobaan salah** per kode sebelum hangus (`INVALID_OTP` `422`).
  - Mengirim OTP baru otomatis membatalkan OTP aktif sebelumnya untuk `(identifier, purpose)` yang sama.
  - `reset_token` hanya berlaku 15 menit, single-use (`consumed_at`), dan saat password berhasil diubah seluruh token Sanctum aktif user di-revoke (`$user->tokens()->delete()`).
  - Untuk `purpose = reset_password` pada identifier yang tidak ditemukan, tetap kembalikan respons sukses generik (anti user-enumeration) tanpa mengirim email.

## Spesifikasi Teknis Detail

1. Buat migration `auth_otps` dan model `AuthOtp` (UUID primary key via `HasUuids`).
2. Buat `OtpDeliveryChannelInterface`, `EmailOtpDeliveryChannel` (mengirim `OtpCodeMail`), dan `WhatsAppOtpDeliveryChannel`.
3. Implementasikan `OtpService`:
   - `sendOtp(string $identifier, OtpPurpose $purpose)`: resolve user, pilih channel (`whatsapp` hanya jika `featureEnabled('whatsapp_otp')` & identifier WA; selain itu `email`), invalidate OTP lama, simpan hash baru, kirim via channel.
   - `verifyOtp(string $identifier, string $code, OtpPurpose $purpose)`: cek expiry & `attempts < max_attempts`, verifikasi hash, increment attempts bila salah; bila benar tandai `verified_at` dan (untuk `reset_password`) terbitkan `reset_token` random 64-char yang disimpan sebagai SHA-256 hash.
   - `resetPasswordWithToken(string $resetToken, string $newPassword)`: validasi `reset_token_hash`, expiry, dan `consumed_at === null`; update password user, tandai `consumed_at`, revoke Sanctum tokens.
4. Daftarkan bindings di `AuthModuleServiceProvider` dan routes di `auth.php` dengan throttle ketat.

## Acceptance Criteria

- [ ] Alur lengkap `send → verify → reset-otp` berfungsi via Email (`Mail::fake()`) dan password baru dapat digunakan untuk login sementara token lama ter-revoke.
- [ ] OTP salah > 5 kali atau lewat 5 menit ditolak dengan `422` (`INVALID_OTP`).
- [ ] Saat `featureEnabled('whatsapp_otp') === false`, channel WhatsApp tidak dipanggil dan pengiriman jatuh aman ke Email-first.
- [ ] Saat `featureEnabled('whatsapp_otp') === true` dengan identifier WA, `WhatsAppOtpDeliveryChannel` dipanggil.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="OtpAuthFlowTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh skenario OTP Email-first, WhatsApp plug-in toggle, brute-force, & reset password hijau; PHPStan Level 8 0 error; Pint 0 diff.
