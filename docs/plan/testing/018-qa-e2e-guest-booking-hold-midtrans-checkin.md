# 018 — [TEST-018] E2E Cross-Stack: Guest Booking, 15m Hold, Midtrans Idempotency & QR Check-In

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-018` (`018-qa-e2e-guest-booking-hold-midtrans-checkin`) |
| **Domain** | `Testing` (E2E / Cross-Stack) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`020-fe-client-cart-vouchers-notes.md`](../frontend/020-fe-client-cart-vouchers-notes.md), [`021-fe-interactive-2d-floor-map-engine.md`](../frontend/021-fe-interactive-2d-floor-map-engine.md), [`022-fe-floor-map-booking-hold-deposit.md`](../frontend/022-fe-floor-map-booking-hold-deposit.md), [`023-fe-midtrans-checkout-instructions.md`](../frontend/023-fe-midtrans-checkout-instructions.md), [`024-fe-payment-confirmed-eticket-lookup.md`](../frontend/024-fe-payment-confirmed-eticket-lookup.md), [`030-fe-admin-bookings-optimistic-status.md`](../frontend/030-fe-admin-bookings-optimistic-status.md), [`031-fe-admin-walk-in-wizard.md`](../frontend/031-fe-admin-walk-in-wizard.md), [`032-fe-admin-qr-checkin-scanner.md`](../frontend/032-fe-admin-qr-checkin-scanner.md), [`033-fe-admin-menu-stock-vouchers-manager.md`](../frontend/033-fe-admin-menu-stock-vouchers-manager.md), [`037-fe-e2e-handoff-docs-report.md`](../frontend/037-fe-e2e-handoff-docs-report.md) |
| **Referensi Plan BE** | [`013-be-floor-plan-pessimistic-hold-scheduler.md`](../backend/013-be-floor-plan-pessimistic-hold-scheduler.md), [`014-be-reservation-core-creation-walkin-authz.md`](../backend/014-be-reservation-core-creation-walkin-authz.md), [`017-be-admin-bookings-status-qr-checkin.md`](../backend/017-be-admin-bookings-status-qr-checkin.md), [`018-be-payment-midtrans-charge-status.md`](../backend/018-be-payment-midtrans-charge-status.md), [`019-be-payment-midtrans-webhook-idempotency.md`](../backend/019-be-payment-midtrans-webhook-idempotency.md), [`023-be-dinebook-demo-seeder-postv1-guards.md`](../backend/023-be-dinebook-demo-seeder-postv1-guards.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`E2E-1`, `E2E-2`, `E2E-4`, `E2E-5`, `DG-1`, `DG-2`) |
| **Target Result** | `docs/result/testing/018-qa-e2e-guest-booking-hold-midtrans-checkin.md` |

---

## Tujuan & Referensi

Memverifikasi alur bisnis kritis lintas-stack (Frontend Live API `VITE_USE_MOCK=false` ↔ Backend Laravel 13 ↔ Database/Redis) dari awal hingga akhir: Guest Booking Pre-Order & Table Deposit, penguncian meja **15 menit** (`lockForUpdate()`), pembayaran Midtrans + **webhook idempotency**, penerbitan E-Ticket QR, Admin QR Check-in (`upcoming` → `seated` → `completed`), serta Admin Walk-in Wizard & Menu/Voucher toggle (`E2E-1`, `E2E-2`, `E2E-4`, `E2E-5`).

## Prasyarat / Environment

- Seluruh QA Backend (`TEST-001`, `TEST-003`–`TEST-009`) dan QA Frontend (`TEST-002`, `TEST-010`–`TEST-017`) berstatus lulus.
- Backend berjalan dengan `DineBookDemoSeeder`, Redis aktif, dan Frontend terhubung ke live API `/api/v1/*`.
- Playwright / E2E runner siap dijalankan terhadap stack lokal.

## Skenario Uji

### 1. Happy Path (`E2E-1`, `E2E-4`, `E2E-5`)
- **`E2E-1` (Guest Pre-Order → Midtrans Webhook → E-Ticket)**:
  1. Guest memilih cabang `Senopati`, menambahkan menu (termasuk kategori `Snack`), menerapkan voucher valid, memilih meja di 2D SVG Floor Map, dan memperoleh hold **15 menit**.
  2. Guest membuat reservasi (`pending_payment`) dan memilih metode pembayaran Midtrans (VA/QRIS).
  3. Simulator mengirim `POST /api/v1/payments/midtrans/webhook` (`settlement` + `signature_key` SHA-512 valid) **sebanyak 2x berturut-turut**; verifikasi idempotency (status tetap `upcoming`, 0 duplikasi) dan UI otomatis beralih ke `M12` → Digital E-Ticket QR (`M13`).
- **`E2E-4` (Admin QR Check-In → Seated → Completed)**:
  1. Staf login di `/admin/login`, membuka Dashboard (`A1`), lalu melakukan Check-in reservasi dari `E2E-1` melalui `/admin/check-in` (`A12`, manual/QR).
  2. Verifikasi status berubah `upcoming` → `seated`, lalu staf menyelesaikan reservasi ke `completed` di `/admin/bookings`.
- **`E2E-5` (Admin Walk-in & Catalog Control)**:
  1. Staf menyelesaikan Walk-in Wizard (`A5–A11`) untuk tamu langsung.
  2. Staf men-toggle stok 1 menu menjadi `Sold Out` di cabang `Senopati` (`A13`) dan men-toggle status aktif 1 voucher (`A17`), lalu verifikasi perubahan langsung tercermin di Client Portal untuk cabang `Senopati` tanpa mengubah cabang lain.

### 2. Edge & Error Path (`E2E-2`)
- **`E2E-2` (Table Deposit & 15m Hold Expiry)**:
  1. Guest melakukan booking meja tanpa menu (masuk Deposit Gate `M6`), lalu hold dibiarkan/disimulasikan kedaluwarsa (`booking:release-expired-holds`).
  2. Verifikasi layar `E1` (Hold Expired) tampil dan meja kembali `available` pada 2D Floor Map bagi pengguna lain.
- Simulasi 2 sesi browser memilih meja dan slot yang sama secara bersamaan memastikan hanya 1 sesi yang berhasil mengunci meja.

### 3. Security & Reliability
- Pengiriman ulang webhook Midtrans (`settlement` duplicate) dan webhook out-of-order (`pending` setelah `settlement`) tidak merusak status `upcoming`/`seated`.

## Perintah Verifikasi

```bash
# Jalankan stack lokal (Backend + Frontend VITE_USE_MOCK=false) lalu eksekusi suite E2E
cd backend && php artisan db:seed --class=DineBookDemoSeeder
cd ../frontend && npx playwright test
```

## Acceptance Criteria

- [ ] Alur penuh `E2E-1` (Guest Pre-Order + Voucher + 15m Hold + Midtrans Webhook 2x idempotent + E-Ticket) lulus 100%.
- [ ] Alur `E2E-2` (Table Deposit + Hold Expiry `E1` + auto-release meja) lulus 100%.
- [ ] Alur `E2E-4` (Admin QR Check-in + transisi `upcoming` → `seated` → `completed`) lulus 100%.
- [ ] Alur `E2E-5` (Admin Walk-in Wizard + Menu Stock Toggle per cabang + Voucher Toggle) lulus 100%.
- [ ] 0 console error kritis dan 0 5xx server error selama seluruh eksekusi E2E.
