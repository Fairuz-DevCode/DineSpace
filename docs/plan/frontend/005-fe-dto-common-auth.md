# 005 — [FE-1.1] DTO Fondasi & Auth (`common.schema.ts`, `auth.schema.ts`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-1.1` |
| **Fase** | Fase 1 — Kontrak DTO (Zod + OpenAPI), Mock Fixtures & Zustand Stores |
| **Owner Bot** | `Frontend` *(Kolaborasi kontrak dengan `Backend`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`004-fe-api-client-formatters-hooks.md`](./004-fe-api-client-formatters-hooks.md) (`FE-0.4`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`Auth` & `Core`), **`DG-3` [Locked — Opsi A]** (OTP 6-digit penuh via `OtpDeliveryChannelInterface`, Email v1 Mailpit/SMTP, WA via `.env`), **`DG-6` [Locked — Opsi A]** (Upgrade `generate-php-dto.mjs` & named schemas) |
| **Referensi** | `backend/app/Modules/Core/Support/ApiResponse.php`, `backend/app/Modules/Auth/`, `.figcraft` `M7–M9`, `A0`, `A16`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/005-fe-dto-common-auth.md` |

---

## Tujuan & Konteks Singkat

Membangun dua file skema Zod fondasi (`common.schema.ts` dan `auth.schema.ts`) berbasis `zod ^4.6.7` + `@asteasolutions/zod-to-openapi` dengan penamaan `snake_case` penuh selaras kontrak API final `/api/v1/*`, `ApiResponse` Laravel (termasuk `PaginationLinks`, `errors: {}`, dan enum bersama `PaymentStatusEnum` & `DietaryTagEnum` untuk menghindari circular import), serta kontrak Auth & OTP 6-digit **`DG-3` [Locked — Opsi A]**.

## Scope & Non-Scope

### In Scope
- Pembuatan `frontend/src/schemas/common.schema.ts` (envelope `ApiResponse`, `PaginationMetaSchema`, `PaginationLinksSchema`, `ApiErrorSchema` defensif `errors: {}`, `FeatureFlagsSchema`, `AppConfigDataSchema`, `AppConfigResponseSchema` (`[EXISTING BE]` untuk `GET /api/v1/config`), `PaymentStatusEnum`, `DietaryTagEnum`, helper `extendZodWithOpenApi`).
- Pembuatan `frontend/src/schemas/auth.schema.ts` (Staff Login, Customer Login `identifier`, Customer Register tanpa wajib `password_confirmation` + `whatsapp_number`, OTP Send/Verify + response schemas, Reset Password With OTP, `AuthUser`, `AuthSessionResponse`).
- Seluruh skema menggunakan named `.openapi('<SchemaName>')` selaras `DG-6` [Locked — Opsi A].
- Unit test `frontend/src/schemas/__tests__/auth.schema.test.ts`.

### Out of Scope / Non-Scope
- Skema domain Branch, Menu, Floor Plan, Voucher, Reservation, Payment, Profile, Analytics (dikerjakan pada [`FE-1.2`](./006-fe-dto-branch-menu-floor-voucher.md) dan [`FE-1.3`](./007-fe-dto-reservation-payment-profile-analytics.md)).
- Registrasi ke `generate-openapi.ts` (dikerjakan pada [`FE-1.4`](./008-fe-openapi-sync-api-v1.md)).
- Perubahan kode backend Laravel maupun `scripts/generate-php-dto.mjs`.

## Target File

- **Create**:
  - `frontend/src/schemas/common.schema.ts`
  - `frontend/src/schemas/auth.schema.ts`
  - `frontend/src/schemas/__tests__/auth.schema.test.ts`

## Kontrak Data, API & Desain

- **Endpoint API (Locked)**:
  - Config & Feature Flags (`[EXISTING BE]`): `GET /api/v1/config` *(publik, tanpa `auth:sanctum`, `throttle:api`; sudah tersedia di branch `Fairuz-DevCode/feat-backend-feature-flag` commit `b1ab6ba`)*.
  - Auth Core: `POST /api/v1/auth/login`, `POST /api/v1/auth/register` *(tanpa wajib `password_confirmation`, menyertakan `whatsapp_number`)*, `POST /api/v1/auth/logout` *(`data: null`)*, `GET /api/v1/auth/me` *(field lengkap: `whatsapp_number`, `avatar_url`, `role`, `staff_code`, `assigned_branch_id`, `current_shift`, `membership_tier`)*.
  - Auth OTP (`DG-3` Locked — Opsi A): `POST /api/v1/auth/otp/send`, `POST /api/v1/auth/otp/verify`, `POST /api/v1/auth/password/reset-otp`.
- **Skema Zod Lengkap**: Lihat bagian [A. `common.schema.ts`](../references/frontend-dto-schemas.md#a-commonschemats-locked) dan [B. `auth.schema.ts`](../references/frontend-dto-schemas.md#b-authschemats-locked--dg-3-opsi-a).
- **Desain `.figcraft`**: `M7`, `M7b`, `M7c`, `M8`, `M9`, `A0`, `A16`.
- **Decision Gates**: **`DG-3` [Locked — Opsi A]** (kontrak OTP 6-digit penuh di balik `OtpDeliveryChannelInterface`, Email v1 Mailpit/SMTP, Redis TTL 5 menit, rate limit ketat, `whatsapp_number` & `identifier`), **`DG-6` [Locked — Opsi A]** (wajib named schema untuk kompatibilitas upgrade `scripts/generate-php-dto.mjs`).

## Spesifikasi Teknis Detail

1. `common.schema.ts`: `PaymentStatusEnum`, `DietaryTagEnum` (`snake_case` lintas domain tanpa circular import), `PaginationMetaSchema`, `PaginationLinksSchema` (`first`, `last`, `prev`, `next` nullable), `ApiErrorSchema` (defensif normalisasi `[]` → `{}` untuk `errors`), `createApiResponseSchema()`, `createPaginatedResponseSchema()` (menyertakan `meta` & `links`), `FeatureFlagsSchema` (`whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud` masing-masing `z.boolean()`), `AppConfigDataSchema` (`{ features: FeatureFlagsSchema }`), `AppConfigResponseSchema` (`createApiResponseSchema(AppConfigDataSchema)` — `[EXISTING BE]`), serta helper `extendZodWithOpenApi(z)`.
2. `auth.schema.ts`: `StaffLoginRequestSchema`, `CustomerLoginRequestSchema` (`identifier` Email/WA), `CustomerRegisterRequestSchema` (tanpa wajib `password_confirmation`, wajib `whatsapp_number`), `SendOtpRequestSchema`, `SendOtpResponseSchema`, `VerifyOtpRequestSchema` (6 digit regex `/^\d{6}$/`), `VerifyOtpResponseSchema`, `ResetPasswordWithOtpRequestSchema` (dengan `.refine` password match), `AuthUserSchema` (field `role`, `staff_code`, `assigned_branch_id`, `current_shift`, `membership_tier`, `whatsapp_number`, `avatar_url`), `AuthSessionResponseSchema` (`token`, `type: 'Bearer'`, `expires_in`, `user`).
3. Seluruh skema menggunakan named `.openapi('<SchemaName>')` agar siap di-generate ke PHP readonly DTO oleh `scripts/generate-php-dto.mjs` (`DG-6` Locked — Opsi A).

## Acceptance Criteria

- [ ] Semua skema (termasuk `FeatureFlagsSchema`, `AppConfigDataSchema`, `AppConfigResponseSchema`) memiliki `.openapi('<SchemaName>')` dan ekspor `z.infer<>`.
- [ ] Validasi OTP 6-digit, format WhatsApp, konfirmasi password, dan payload `GET /api/v1/config` (`AppConfigResponseSchema`) teruji pada skenario valid & invalid.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/schemas/__tests__/auth.schema.test.ts && npm run typecheck
```

- **Gate Lulus**: Seluruh skenario valid & invalid pada `auth.schema.test.ts` lulus 100%.
