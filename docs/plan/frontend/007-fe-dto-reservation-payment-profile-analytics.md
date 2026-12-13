# 007 — [FE-1.3] DTO Reservasi, Pembayaran, Profil & Analitik Admin

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-1.3` |
| **Fase** | Fase 1 — Kontrak DTO (Zod + OpenAPI), Mock Fixtures & Zustand Stores |
| **Owner Bot** | `Frontend` *(Kolaborasi kontrak dengan `Backend`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`006-fe-dto-branch-menu-floor-voucher.md`](./006-fe-dto-branch-menu-floor-voucher.md) (`FE-1.2`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (modul baru), **`DG-1` [Locked by Owner]** (`branch_id` default `'senopati'`), **`DG-6` [Locked — Opsi A]** (Upgrade `generate-php-dto.mjs` & named schemas) |
| **Referensi** | `.figcraft` `M4–M6`, `M10–M18f`, `A1–A12`, `A14b`, `A16`, [`docs/PRD.md` (ADR-0003)](../../PRD.md#adr-0003-hybrid-guest-booking-with-sanctum-auth), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/007-fe-dto-reservation-payment-profile-analytics.md` |

---

## Tujuan & Konteks Singkat

Mengganti placeholder lama `reservation.schema.ts` (yang sebelumnya camelCase) dengan skema reservasi produksi `snake_case` lengkap, serta menambahkan skema `payment.schema.ts`, `profile.schema.ts`, `analytics.schema.ts`, dan barrel export `src/schemas/index.ts` agar seluruh 10 domain DTO siap diregistrasikan ke OpenAPI dan dikonsumsi oleh mock maupun UI.

## Scope & Non-Scope

### In Scope
- Penggantian `frontend/src/schemas/reservation.schema.ts` dengan skema penuh (7 status reservasi, pre-order items, create/detail, list query, guest lookup, cancel preview/confirm, reschedule, admin status update, QR check-in).
- Pembuatan `frontend/src/schemas/payment.schema.ts`, `profile.schema.ts`, `analytics.schema.ts`, dan barrel `frontend/src/schemas/index.ts`.
- Pembersihan referensi lama bila ada yang bergantung pada placeholder `reservation.schema.ts` camelCase.
- Unit test `frontend/src/schemas/__tests__/reservation-payment.schema.test.ts`.

### Out of Scope / Non-Scope
- Registrasi path ke `generate-openapi.ts` (dikerjakan pada [`FE-1.4`](./008-fe-openapi-sync-api-v1.md)).
- Implementasi mock fixtures & stores (dikerjakan pada [`FE-1.5`](./009-fe-mock-fixtures-zustand-stores.md)).

## Target File

- **Modify (replace placeholder)**:
  - `frontend/src/schemas/reservation.schema.ts`
- **Create**:
  - `frontend/src/schemas/payment.schema.ts`
  - `frontend/src/schemas/profile.schema.ts`
  - `frontend/src/schemas/analytics.schema.ts`
  - `frontend/src/schemas/index.ts`
  - `frontend/src/schemas/__tests__/reservation-payment.schema.test.ts`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock di FE paralel dgn BE)**:
  - Reservations: `POST /api/v1/reservations` *(tolak `source: 'walk_in'` `403` untuk non-staff)*, `GET /api/v1/reservations`, `POST /api/v1/reservations/lookup` *(terbitkan `guest_access_token`)*, `GET /api/v1/reservations/{code}`, `GET /api/v1/reservations/{code}/cancel-preview`, `POST /api/v1/reservations/{code}/cancel`, `PATCH /api/v1/reservations/{code}/reschedule` *(keempat endpoint `{code}` wajib verifikasi `contact`/`guest_access_token` untuk guest)*.
  - Admin Bookings & Check-in: `GET /api/v1/admin/bookings`, `POST /api/v1/admin/bookings` *(opsional walk-in khusus staf)*, `GET /api/v1/admin/bookings/{code}`, `PATCH /api/v1/admin/bookings/{code}/status`, `POST /api/v1/admin/check-in`.
  - Payments: `POST /api/v1/payments`, `GET /api/v1/payments/{id}/status`, `POST /api/v1/payments/midtrans/webhook`.
  - Profile & Media: `GET/PATCH /api/v1/profile` *(partial + `avatar_url`)*, `GET/PUT /api/v1/profile/dietary`, `POST /api/v1/media/presign`.
  - Admin Analytics: `GET /api/v1/admin/analytics/dashboard` *(`week_of_month` deterministik 1..5)*.
- **Skema Zod Lengkap**: Lihat bagian [F. `reservation.schema.ts`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security), [G. `payment.schema.ts`](../references/frontend-dto-schemas.md#g-paymentschemats-locked--status-polling--midtrans-webhook), dan [H. `profile.schema.ts` & `analytics.schema.ts`](../references/frontend-dto-schemas.md#h-profileschemats--analyticsschemats-locked--partial-profile--named-analytics-schemas).
- **Decision Gates**: **`DG-1` [Locked by Owner]** (`branch_id` fleksibel default `'senopati'`), **`DG-6` [Locked — Opsi A]** (wajib named schema untuk seluruh nested object penting: `ReservationTable`, `ReservationGuest`, `ReservationPricing`, `RevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, `TopPreorderedItem`).

## Spesifikasi Teknis Detail

1. `reservation.schema.ts`: impor `PaymentStatusEnum` & `DietaryTagEnum` dari `./common.schema` (bebas circular import); `ReservationStatusEnum` (7 status dengan `'upcoming'` terkunci kanonik di DB/BE/FE), `BookingTypeEnum`, **named nested schemas** (`ReservationTableSchema`, `ReservationGuestSchema`, `ReservationPricingSchema`), `PreorderLineItemInputSchema`, `PreorderLineItemSchema`, `CreateReservationRequestSchema` (`dietary_tags: z.array(DietaryTagEnum)`, catatan walk-in guard), `ReservationDetailSchema`, `ReservationListQuerySchema` (`branch_id?`, `status?`, `search?`, `date?`, `page?`, `per_page?`), `GuestLookupRequestSchema`, `GuestLookupResponseSchema` (`reservation`, `guest_access_token`, `guest_access_expires_at`), `GuestVerificationQuerySchema`, `CancelPreviewResponseSchema`, `CancelReservationRequestSchema` (opsional `contact`/`guest_access_token`), `RescheduleReservationRequestSchema` (opsional `contact`/`guest_access_token`), `AdminUpdateReservationStatusRequestSchema`, `QrCheckInRequestSchema`.
2. `payment.schema.ts`: impor `PaymentStatusEnum` dari `./common.schema` (tanpa circular import); `PaymentChannelEnum` (11 channel: 6 Bank VA, 3 E-Wallet/QRIS, 2 PayLater), `CreatePaymentRequestSchema`, `PaymentInstructionResponseSchema`, **`PaymentStatusResponseSchema`** (`GET /api/v1/payments/{id}/status`), dan `MidtransWebhookPayloadSchema` (referensi kontrak webhook).
3. `profile.schema.ts`: impor `DietaryTagEnum` (`snake_case`) dari `./common.schema`; **`CustomerProfileResponseSchema`** (termasuk `birthday` & `avatar_url`), **`UpdateCustomerProfileRequestSchema`** bersifat **partial** + menyertakan `avatar_url` nullable, `DietaryPreferencesSchema` (`tags: z.array(DietaryTagEnum)` + `additional_notes` max 250), `MediaUploadPresignRequestSchema` (validasi MIME `jpeg|png|webp` & max `5 * 1024 * 1024`), `MediaUploadPresignResponseSchema`.
4. `analytics.schema.ts`: `AdminDashboardQuerySchema` (`week_of_month` deterministik `1..5`: hari 1–7, 8–14, 15–21, 22–28, 29–31), **named nested schemas** (`RevenueSummarySchema`, `DailyRevenuePointSchema`, `TodayBookingsSummarySchema`, `TopPreorderedItemSchema`), dan `AdminDashboardResponseSchema`.
5. `index.ts`: Barrel export terorganisir tanpa circular import.

## Acceptance Criteria

- [ ] Placeholder `reservation.schema.ts` lama (camelCase) tergantikan bersih tanpa mematahkan referensi lama.
- [ ] Semua skema ter-export dari `src/schemas/index.ts`.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/schemas/__tests__/reservation-payment.schema.test.ts && npm run typecheck
```

- **Gate Lulus**: Unit test `reservation-payment.schema.test.ts` lulus 100% dan `tsc --noEmit` bersih.
