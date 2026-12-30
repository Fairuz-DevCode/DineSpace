# Indeks Rencana Pengujian (Testing Plan) — Dine Space (DineBook)

> **Status Dokumen**: Siap Review Owner · **19 Task QA Terstruktur** (`TEST-001` s.d. `TEST-019` · `001`–`003` **Done**, `004`–`019` Pending)
> **Cakupan 100%**: Backend [`BE-001`–`BE-024`](../backend/README.md) (24/24) · Frontend [`FE-001`–`FE-037`](../README.md#5-indeks-lengkap-37-task-atomik-fe-01-sd-fe-74) (37/37) · E2E / Cross-Stack Kritis (`E2E-1`–`E2E-5` + Security)
> **Master Roadmap**: [`../README.md`](../README.md) · **Aturan Pencatatan Hasil (1-to-1)**: [`../../result/README.md`](../../result/README.md)

---

## 1. Backend QA (`BE-001` s.d. `BE-024` — 24/24 Tercakup)

| Task ID | File Plan (`docs/plan/testing/`) | Cakupan Backend | Fokus Pengujian | Status | Pasangan Result (`docs/result/testing/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `TEST-001` | [`001-qa-be-feature-flags.md`](./001-qa-be-feature-flags.md) | `BE-001` | Feature Flags Level 1 & `GET /api/v1/config` (`throttle:api`, `405`, `429`, `500`) | **Done** *(PASS WITH NOTES)* | [`001-qa-be-feature-flags.md`](../../result/testing/001-qa-be-feature-flags.md) |
| `TEST-003` | [`003-qa-be-002-005.md`](./003-qa-be-002-005.md) | `BE-002`–`BE-005` | Error Envelope `errors: {}`, Exception Renderers, PHP DTO Generator (`DG-6`), RBAC & Auth `snake_case`/`identifier` | **Done** *(PASS WITH NOTES)* | [`003-qa-be-002-005.md`](../../result/testing/003-qa-be-002-005.md) |
| `TEST-004` | [`004-qa-be-006-auth-otp.md`](./004-qa-be-006-auth-otp.md) | `BE-006` | Auth OTP 6-digit Email-first (`OtpDeliveryChannelInterface`), Redis TTL 5m, rate limit & WhatsApp plug-in (`DG-3`) | Pending | `docs/result/testing/004-qa-be-006-auth-otp.md` |
| `TEST-005` | [`005-qa-be-007-011-branch-menu-voucher.md`](./005-qa-be-007-011-branch-menu-voucher.md) | `BE-007`–`BE-011` | Branch multi-cabang (`DG-1`), Menu client/admin & Stock per cabang (`DG-5` `'snack'`), Voucher validation & admin CRUD | Pending | `docs/result/testing/005-qa-be-007-011-branch-menu-voucher.md` |
| `TEST-006` | [`006-qa-be-012-013-floor-plan-hold.md`](./006-qa-be-012-013-floor-plan-hold.md) | `BE-012`–`BE-013` | FloorPlan SVG `718×300`, Availability, 15m Pessimistic Hold (`lockForUpdate()`) & Scheduler auto-release (`DG-2`) | Pending | `docs/result/testing/006-qa-be-012-013-floor-plan-hold.md` |
| `TEST-007` | [`007-qa-be-014-017-reservation-admin-checkin.md`](./007-qa-be-014-017-reservation-admin-checkin.md) | `BE-014`–`BE-017` | Reservation Core, Walk-in `403` guard, History, Guest Lookup `guest_access_token`, Cancel/Reschedule H-24, Admin Bookings & QR Check-in | Pending | `docs/result/testing/007-qa-be-014-017-reservation-admin-checkin.md` |
| `TEST-008` | [`008-qa-be-018-019-payment-midtrans-webhook.md`](./008-qa-be-018-019-payment-midtrans-webhook.md) | `BE-018`–`BE-019` | Midtrans 11 kanal Charge/Status & Webhook SHA-512 `signature_key` + Idempotency (`DG-2`) | Pending | `docs/result/testing/008-qa-be-018-019-payment-midtrans-webhook.md` |
| `TEST-009` | [`009-qa-be-020-024-profile-media-analytics-seeder-gate.md`](./009-qa-be-020-024-profile-media-analytics-seeder-gate.md) | `BE-020`–`BE-024` | Profile/Dietary/Staff shift, Media S3 Presign, Admin Analytics (`week_of_month` 1..5), Demo Seeder, Post-v1 Guards & OpenAPI DTO Parity Gate | Pending | `docs/result/testing/009-qa-be-020-024-profile-media-analytics-seeder-gate.md` |

---

## 2. Frontend QA (`FE-001` s.d. `FE-037` — 37/37 Tercakup)

| Task ID | File Plan (`docs/plan/testing/`) | Cakupan Frontend | Fokus Pengujian | Status | Pasangan Result (`docs/result/testing/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `TEST-002` | [`002-qa-fe-001-005.md`](./002-qa-fe-001-005.md) | `FE-001`–`FE-005` | Form Deps/Satoshi, Design Tokens Light/Dark, TanStack Query Global Errors, API Client/Formatters/Hooks, Auth/Common DTO | **Done** *(Re-Test PASS)* | [`002-qa-fe-001-005.md`](../../result/testing/002-qa-fe-001-005.md) |
| `TEST-010` | [`010-qa-fe-006-009-dto-openapi-mocks.md`](./010-qa-fe-006-009-dto-openapi-mocks.md) | `FE-006`–`FE-009` | Remaining Domain DTOs, OpenAPI 3.0.3 Sync (`/api/v1/*`, `DG-6`), Mock Fixtures `.parse()` & 3 Isolated Zustand Stores | Pending | `docs/result/testing/010-qa-fe-006-009-dto-openapi-mocks.md` |
| `TEST-011` | [`011-qa-fe-010-017-atoms-shells-routing.md`](./011-qa-fe-010-017-atoms-shells-routing.md) | `FE-010`–`FE-017` | Atoms, Molecules, Client/Admin App Shells, TanStack Router `_client`/`/auth`/`_admin` & Auth Guards | Pending | `docs/result/testing/011-qa-fe-010-017-atoms-shells-routing.md` |
| `TEST-012` | [`012-qa-fe-018-020-025-client-auth-discovery-menu-cart.md`](./012-qa-fe-018-020-025-client-auth-discovery-menu-cart.md) | `FE-018`–`FE-020`, `FE-025` | Customer Auth OTP (`M7–M9`), Splash/Discovery (`M0–M1f`), Menu Catalog/Detail (`M2–M3f`, `Snack`), Cart/Vouchers/Notes (`M4–M4c`) | Pending | `docs/result/testing/012-qa-fe-018-020-025-client-auth-discovery-menu-cart.md` |
| `TEST-013` | [`013-qa-fe-021-022-floor-map-booking-hold.md`](./013-qa-fe-021-022-floor-map-booking-hold.md) | `FE-021`–`FE-022` | Interactive 2D SVG Floor Map Engine (`718×300`, `M5–M5e`, `E3`) & Booking Hold 15m / Deposit Gate (`M5f`, `M6`) | Pending | `docs/result/testing/013-qa-fe-021-022-floor-map-booking-hold.md` |
| `TEST-014` | [`014-qa-fe-023-024-checkout-eticket.md`](./014-qa-fe-023-024-checkout-eticket.md) | `FE-023`–`FE-024` | Midtrans 11-Channel Checkout & Instructions (`M10–M11c`, `E1–E2`), Payment Confirmed, E-Ticket QR & Guest Lookup (`M12–M13`, `E6`) | Pending | `docs/result/testing/014-qa-fe-023-024-checkout-eticket.md` |
| `TEST-015` | [`015-qa-fe-026-027-history-profile.md`](./015-qa-fe-026-027-history-profile.md) | `FE-026`–`FE-027` | Booking History, Cancel/Refund Preview, Reschedule H-24 max 1x (`M14–M17`, `S6`) & Customer Profile/Dark Mode/Dietary/Policy (`M18–M18f`) | Pending | `docs/result/testing/015-qa-fe-026-027-history-profile.md` |
| `TEST-016` | [`016-qa-fe-028-033-admin-portal.md`](./016-qa-fe-028-033-admin-portal.md) | `FE-028`–`FE-033` | Staff Login/Profile (`A0`, `A16`, `AE5`), Dashboard (`A1`), Bookings Optimistic Status (`A2–A4`), Walk-in (`A5–A11`), QR Scanner (`A12`), Menu/Vouchers (`A13–A18`) | Pending | `docs/result/testing/016-qa-fe-028-033-admin-portal.md` |
| `TEST-017` | [`017-qa-fe-034-037-parity-a11y-verify-handoff.md`](./017-qa-fe-034-037-parity-a11y-verify-handoff.md) | `FE-034`–`FE-037` | 14 Skeleton & 12 Error Parity, Responsive `390/768/1440px` × Light/Dark, WCAG 2.2 AA, `npm run verify` & E2E Handoff | Pending | `docs/result/testing/017-qa-fe-034-037-parity-a11y-verify-handoff.md` |

---

## 3. E2E / Cross-Stack QA (Kritis)

| Task ID | File Plan (`docs/plan/testing/`) | Cakupan E2E / Lintas-Stack | Fokus Pengujian | Status | Pasangan Result (`docs/result/testing/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `TEST-018` | [`018-qa-e2e-guest-booking-hold-midtrans-checkin.md`](./018-qa-e2e-guest-booking-hold-midtrans-checkin.md) | `E2E-1`, `E2E-2`, `E2E-4`, `E2E-5` | Guest Pre-Order/Deposit + 15m Hold + Midtrans Webhook Idempotency + E-Ticket + Admin QR Check-in + Walk-in & Stock/Voucher Toggle | Pending | `docs/result/testing/018-qa-e2e-guest-booking-hold-midtrans-checkin.md` |
| `TEST-019` | [`019-qa-e2e-security-idor-portal-isolation.md`](./019-qa-e2e-security-idor-portal-isolation.md) | `E2E-3`, `E2E-4` Security | Anti-IDOR Guest Lookup (`guest_access_token`) & Cross-Customer, Reschedule 1/1, Portal Isolation Customer vs Staff/Admin, Walk-in `403`, Webhook Tampering | Pending | `docs/result/testing/019-qa-e2e-security-idor-portal-isolation.md` |

---

## 4. Matriks Verifikasi Cakupan 100% (`BE-001..024` & `FE-001..037`)

### 4.1 Pemetaan Backend (`BE-001` s.d. `BE-024`)
- `BE-001` → [`TEST-001`](./001-qa-be-feature-flags.md)
- `BE-002`, `BE-003`, `BE-004`, `BE-005` → [`TEST-003`](./003-qa-be-002-005.md)
- `BE-006` → [`TEST-004`](./004-qa-be-006-auth-otp.md)
- `BE-007`, `BE-008`, `BE-009`, `BE-010`, `BE-011` → [`TEST-005`](./005-qa-be-007-011-branch-menu-voucher.md)
- `BE-012`, `BE-013` → [`TEST-006`](./006-qa-be-012-013-floor-plan-hold.md)
- `BE-014`, `BE-015`, `BE-016`, `BE-017` → [`TEST-007`](./007-qa-be-014-017-reservation-admin-checkin.md)
- `BE-018`, `BE-019` → [`TEST-008`](./008-qa-be-018-019-payment-midtrans-webhook.md)
- `BE-020`, `BE-021`, `BE-022`, `BE-023`, `BE-024` → [`TEST-009`](./009-qa-be-020-024-profile-media-analytics-seeder-gate.md)

### 4.2 Pemetaan Frontend (`FE-001` s.d. `FE-037`)
- `FE-001`, `FE-002`, `FE-003`, `FE-004`, `FE-005` → [`TEST-002`](./002-qa-fe-001-005.md)
- `FE-006`, `FE-007`, `FE-008`, `FE-009` → [`TEST-010`](./010-qa-fe-006-009-dto-openapi-mocks.md)
- `FE-010`, `FE-011`, `FE-012`, `FE-013`, `FE-014`, `FE-015`, `FE-016`, `FE-017` → [`TEST-011`](./011-qa-fe-010-017-atoms-shells-routing.md)
- `FE-018`, `FE-019`, `FE-020`, `FE-025` → [`TEST-012`](./012-qa-fe-018-020-025-client-auth-discovery-menu-cart.md)
- `FE-021`, `FE-022` → [`TEST-013`](./013-qa-fe-021-022-floor-map-booking-hold.md)
- `FE-023`, `FE-024` → [`TEST-014`](./014-qa-fe-023-024-checkout-eticket.md)
- `FE-026`, `FE-027` → [`TEST-015`](./015-qa-fe-026-027-history-profile.md)
- `FE-028`, `FE-029`, `FE-030`, `FE-031`, `FE-032`, `FE-033` → [`TEST-016`](./016-qa-fe-028-033-admin-portal.md)
- `FE-034`, `FE-035`, `FE-036`, `FE-037` → [`TEST-017`](./017-qa-fe-034-037-parity-a11y-verify-handoff.md)
