# 025 — [FE-5.3] Customer Auth Flows (`M7`, `M7b`, `M7c`, `M8`, `M9`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-5.3` |
| **Fase** | Fase 5 — Checkout Midtrans, Customer Auth & Self-Service Management |
| **Owner Bot** | `Frontend` *(Koordinasi endpoint OTP & WA dengan `Backend`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`005-fe-dto-common-auth.md`](./005-fe-dto-common-auth.md) (`FE-1.1`), [`010-fe-atoms-actions-form-controls.md`](./010-fe-atoms-actions-form-controls.md) (`FE-2.1`), [`016-fe-routing-customer-auth.md`](./016-fe-routing-customer-auth.md) (`FE-3.2`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`/api/v1/auth/*` + OTP 6-digit penuh), **`DG-3` [Locked — Opsi A]** (Kontrak OTP 6-digit penuh di balik `OtpDeliveryChannelInterface`, Email v1 Mailpit/SMTP, WA via `.env`, `whatsapp_number` & login `identifier`) |
| **Referensi** | `.figcraft` `M7–M9`, [`docs/PRD.md` (ADR-0003)](../../PRD.md#adr-0003-hybrid-guest-booking-with-sanctum-auth), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/025-fe-customer-auth-flows.md` |

---

## Tujuan & Konteks Singkat

Mengimplementasikan seluruh 5 layar autentikasi opsional customer (`M7` Login, `M7b` Register, `M7c` Reset Password, `M8` Verify 6-digit OTP, `M9` Create New Password) menggunakan `react-hook-form` + `zodResolver`, menyimpan sesi secara terisolasi pada `clientSession` (`useAuthStore`), dan tetap menyediakan opsi "Lanjut sebagai Tamu" (ADR-0003).

## Scope & Non-Scope

### In Scope
- API & hooks autentikasi (`auth.api.ts`, `use-auth.ts`).
- 5 halaman Auth customer: `ClientLoginPage`, `ClientRegisterPage`, `ResetPasswordPage`, `VerifyOtpPage`, `NewPasswordPage`.
- Pemetaan error validasi server `422` (`ApiClientError.fieldErrors`) ke field `react-hook-form`.
- Component tests untuk Login, Register, dan OTP flow.

### Out of Scope / Non-Scope
- Staff Portal Login `A0` (dikerjakan pada [`FE-6.1`](./028-fe-admin-staff-login-profile.md)).
- Implementasi endpoint OTP WhatsApp/Email di backend Laravel (`DG-3`).

## Target File

- **Create**:
  - `frontend/src/features/auth/api/auth.api.ts`
  - `frontend/src/features/auth/hooks/use-auth.ts`
  - `frontend/src/features/auth/pages/client-login-page.tsx`
  - `frontend/src/features/auth/pages/client-register-page.tsx`
  - `frontend/src/features/auth/pages/reset-password-page.tsx`
  - `frontend/src/features/auth/pages/verify-otp-page.tsx`
  - `frontend/src/features/auth/pages/new-password-page.tsx`
  - `frontend/src/features/auth/__tests__/customer-auth.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — `DG-3` Opsi A)**:
  - Auth Core: `POST /api/v1/auth/login` (`identifier` Email/WA + `password`), `POST /api/v1/auth/register` (`name`, `whatsapp_number`, `email`, `password` — tanpa wajib `password_confirmation`), `POST /api/v1/auth/logout` (`data: null`), `GET /api/v1/auth/me` (seluruh envelope `ApiResponse::success()` `snake_case`).
  - Auth OTP (`DG-3` Locked — Opsi A): `POST /api/v1/auth/otp/send`, `POST /api/v1/auth/otp/verify`, `POST /api/v1/auth/password/reset-otp` (Redis TTL 5 menit, rate limit ketat `429 RATE_LIMITED`; v1 pengiriman via Email Mailpit/SMTP, WhatsApp siap plug-in lewat `.env`).
- **Skema DTO Terkait**: `CustomerLoginRequestSchema`, `CustomerRegisterRequestSchema`, `SendOtpRequestSchema`, `SendOtpResponseSchema`, `VerifyOtpRequestSchema`, `VerifyOtpResponseSchema`, `ResetPasswordWithOtpRequestSchema`, `AuthSessionResponseSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#b-authschemats-locked--dg-3-opsi-a).
- **Desain `.figcraft`**: `M7`, `M7b`, `M7c`, `M8` (6-digit OTP + resend timer `00:45`), `M9`.
- **Decision Gate `DG-3` [Locked — Opsi A]**: Kontrak OTP 6-digit penuh dikunci untuk FE dan BE (FE memakai mock router saat `VITE_USE_MOCK=true` dan langsung terhubung ke live endpoint OTP Email Mailpit/SMTP saat integrasi).

## Spesifikasi Teknis Detail

1. Gunakan `react-hook-form` + `zodResolver` untuk semua form Auth.
2. `ClientLoginPage` (`M7`): input Email/WhatsApp + Password (toggle show/hide), link "Lupa Password", link "Daftar", serta link "Lanjut sebagai Tamu". Setelah sukses, simpan sesi ke `useAuthStore.setClientSession()` dan navigasi ke `redirect ?? '/'`.
3. `ClientRegisterPage` (`M7b`): Full Name, WhatsApp (`PhoneInput` `+62`), Email, Password.
4. `ResetPasswordPage` (`M7c`) → `VerifyOtpPage` (`M8`: 6-digit `OtpInput`, timer resend `00:45`, pesan error kode salah) → `NewPasswordPage` (`M9`: New Password + Confirm Password).

## Acceptance Criteria

- [ ] Error validasi server (`422`) dipetakan langsung ke field form terkait.
- [ ] Login customer tidak memengaruhi `adminSession`.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/auth/__tests__/customer-auth.test.tsx && npm run verify
```

- **Gate Lulus**: Component test Login, Register, dan OTP flow serta `npm run verify` lulus.
