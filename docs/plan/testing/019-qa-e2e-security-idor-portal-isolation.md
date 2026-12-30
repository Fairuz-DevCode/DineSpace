# 019 — [TEST-019] E2E Cross-Stack Security: Anti-IDOR, Self-Service H-24 & Portal Isolation

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-019` (`019-qa-e2e-security-idor-portal-isolation`) |
| **Domain** | `Testing` (E2E / Cross-Stack Security) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`017-fe-routing-admin-portal-guards.md`](../frontend/017-fe-routing-admin-portal-guards.md), [`024-fe-payment-confirmed-eticket-lookup.md`](../frontend/024-fe-payment-confirmed-eticket-lookup.md), [`026-fe-booking-history-cancel-reschedule.md`](../frontend/026-fe-booking-history-cancel-reschedule.md), [`028-fe-admin-staff-login-profile.md`](../frontend/028-fe-admin-staff-login-profile.md), [`037-fe-e2e-handoff-docs-report.md`](../frontend/037-fe-e2e-handoff-docs-report.md) |
| **Referensi Plan BE** | [`004-be-rbac-roles-portal-isolation-middleware.md`](../backend/004-be-rbac-roles-portal-isolation-middleware.md), [`014-be-reservation-core-creation-walkin-authz.md`](../backend/014-be-reservation-core-creation-walkin-authz.md), [`015-be-reservation-history-guest-lookup-access-token.md`](../backend/015-be-reservation-history-guest-lookup-access-token.md), [`016-be-reservation-cancel-refund-reschedule.md`](../backend/016-be-reservation-cancel-refund-reschedule.md), [`019-be-payment-midtrans-webhook-idempotency.md`](../backend/019-be-payment-midtrans-webhook-idempotency.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`E2E-3`, `E2E-4` Security, `DG-2`, `DG-4`, Aturan Keamanan Kontrak) |
| **Target Result** | `docs/result/testing/019-qa-e2e-security-idor-portal-isolation.md` |

---

## Tujuan & Referensi

Memverifikasi pertahanan keamanan lintas-stack (Frontend + Backend) pada skenario paling kritis: Anti-IDOR pada Guest Lookup & self-service reservasi (`E2E-3`), penegakan aturan Reschedule H-24 max 1x & Cancel/Refund preview (`DG-2`), isolasi portal ketat antara Customer vs Staff/Admin (UI guard + API middleware `staff.only`), perlindungan `source: 'walk_in'`, serta penolakan webhook Midtrans dengan `signature_key` palsu.

## Prasyarat / Environment

- Stack Frontend (`VITE_USE_MOCK=false`) dan Backend live berjalan dengan data `DineBookDemoSeeder`.
- Tersedia akun uji untuk role `customer`, `staff`/`host`, dan `admin` (serta sesi guest tanpa login).

## Skenario Uji

### 1. Happy Path (`E2E-3`)
- Guest membuka Lookup (`/bookings`), memasukkan `booking_code + contact` valid, memperoleh `guest_access_token`, melihat detail reservasi, melakukan **Reschedule** 1x pada `≥ 24 jam` (verifikasi `reschedule_count` menjadi `1/1`), lalu membuka **Cancel/Refund Preview** (`0%` fee untuk `≥ 24 jam`, `50%` fee untuk `< 24 jam`).
- Staf terautentikasi dapat mengakses seluruh rute `/admin/*` dan API `/api/v1/admin/*` tanpa hambatan.

### 2. Edge & Error Path
- Percobaan Reschedule ke-2 pada reservasi yang sama ditolak baik di UI maupun API (`422`).
- Pencarian Guest Lookup dengan `booking_code` benar tetapi `contact` salah ditolak dan menampilkan state `E6`; percobaan berulang memicu rate limit (`429 RATE_LIMITED`).

### 3. Security: Anti-IDOR, Portal Isolation & Tampering
- **Anti-IDOR Guest & Cross-Customer**:
  - Akses langsung ke `GET /api/v1/reservations/{code}`, `cancel-preview`, `cancel`, atau `reschedule` tanpa sesi pemilik dan tanpa `X-Guest-Access-Token` valid ditolak (`401`/`403`).
  - Customer A yang login tidak dapat mengakses, membatalkan, atau me-reschedule reservasi milik Customer B (`403 FORBIDDEN`).
- **Portal Isolation (Customer vs Staff/Admin)**:
  - Guest dan user `customer` yang membuka `/admin`, `/admin/bookings`, `/admin/menu`, atau `/admin/vouchers` di browser langsung diarahkan ke `/admin/login`.
  - Token Bearer milik `customer` yang dikirim langsung ke `/api/v1/admin/*` ditolak dengan `403 FORBIDDEN` (`errors: {}`).
- **Walk-in Privilege Escalation**:
  - Request `POST /api/v1/reservations` dengan payload `source: 'walk_in'` oleh guest atau `customer` ditolak dengan `403 FORBIDDEN`.
- **Midtrans Signature Tampering**:
  - Request `POST /api/v1/payments/midtrans/webhook` dengan `signature_key` tidak valid atau `gross_amount` dimodifikasi ditolak (`401`/`403`) dan tidak mengubah status reservasi.

## Perintah Verifikasi

```bash
# Eksekusi suite E2E security & cross-stack
cd frontend && npx playwright test --grep "security|idor|isolation|E2E-3"
cd ../backend && php artisan test --filter="Security|Authz|Isolation|Webhook"
```

## Acceptance Criteria

- [ ] Alur `E2E-3` (Guest Lookup + Reschedule limit `1/1` + Cancel/Refund Preview) lulus 100%.
- [ ] Seluruh uji Anti-IDOR (guest tanpa token & lintas customer) mengembalikan `401`/`403` tanpa kebocoran data.
- [ ] Isolasi Portal Customer vs Staff/Admin terverifikasi baik di TanStack Router guard (`_admin.tsx`) maupun API middleware (`staff.only`).
- [ ] Penolakan `source: 'walk_in'` bagi non-staff (`403`) dan penolakan webhook Midtrans bertanda tangan palsu lulus 100%.
