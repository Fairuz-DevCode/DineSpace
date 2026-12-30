# 007 — [TEST-007] QA Backend Reservation Core, Self-Service & Admin Check-In (`BE-014`–`BE-017`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-007` (`007-qa-be-014-017-reservation-admin-checkin`) |
| **Domain** | `Testing` (QA Backend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan BE** | [`014-be-reservation-core-creation-walkin-authz.md`](../backend/014-be-reservation-core-creation-walkin-authz.md), [`015-be-reservation-history-guest-lookup-access-token.md`](../backend/015-be-reservation-history-guest-lookup-access-token.md), [`016-be-reservation-cancel-refund-reschedule.md`](../backend/016-be-reservation-cancel-refund-reschedule.md), [`017-be-admin-bookings-status-qr-checkin.md`](../backend/017-be-admin-bookings-status-qr-checkin.md) |
| **Referensi Plan FE Terkait** | [`022-fe-floor-map-booking-hold-deposit.md`](../frontend/022-fe-floor-map-booking-hold-deposit.md), [`024-fe-payment-confirmed-eticket-lookup.md`](../frontend/024-fe-payment-confirmed-eticket-lookup.md), [`026-fe-booking-history-cancel-reschedule.md`](../frontend/026-fe-booking-history-cancel-reschedule.md), [`030-fe-admin-bookings-optimistic-status.md`](../frontend/030-fe-admin-bookings-optimistic-status.md), [`031-fe-admin-walk-in-wizard.md`](../frontend/031-fe-admin-walk-in-wizard.md), [`032-fe-admin-qr-checkin-scanner.md`](../frontend/032-fe-admin-qr-checkin-scanner.md) |
| **Standar Acuan** | [`../backend/README.md`](../backend/README.md), [`../README.md`](../README.md) (`DG-1`, `DG-2`, `DG-4`, `ADR-0002/0003`) |
| **Target Result** | `docs/result/testing/007-qa-be-014-017-reservation-admin-checkin.md` |

---

## Tujuan & Referensi

Memverifikasi seluruh siklus hidup reservasi pada [`BE-014`](../backend/014-be-reservation-core-creation-walkin-authz.md) s.d. [`BE-017`](../backend/017-be-admin-bookings-status-qr-checkin.md): pembuatan reservasi (pre-order & deposit) beserta pricing engine, otorisasi `walk_in`, riwayat customer, guest lookup & `guest_access_token`, cancel/refund preview (`≥ 24 jam` gratis vs `< 24 jam` fee 50%), reschedule H-24 maksimal 1x, state machine 7 status kanonik (`pending_payment`, `upcoming`, `seated`, `completed`, `no_show`, `cancelled`, `expired`), serta Admin QR Check-in (`POST /api/v1/admin/check-in`).

## Prasyarat / Environment

- Implementasi `BE-014`–`BE-017` selesai (termasuk dependensi `Branch`, `Menu`, `Voucher`, dan `FloorPlan`).
- Environment test PHPUnit, Redis/cache untuk `guest_access_token`, Laravel Pint, dan PHPStan Level 8 aktif.

## Skenario Uji

### 1. Happy Path
- **Create (`BE-014`)**: `POST /api/v1/reservations` dengan `hold_id` valid menghitung subtotal menu, diskon voucher, pajak/biaya, dan deposit secara deterministik, lalu menghasilkan `booking_code` (`DB-*`), status `pending_payment`, dan `guest_access_token` untuk tamu non-login.
- **History & Lookup (`BE-015`)**: `GET /api/v1/reservations` mengembalikan riwayat milik customer terautentikasi; `POST /api/v1/reservations/lookup` dengan `booking_code + contact` valid menerbitkan `guest_access_token` dan mengembalikan detail reservasi.
- **Cancel & Reschedule (`BE-016`)**:
  - `GET /api/v1/reservations/{code}/cancel-preview` mengembalikan `cancellation_fee_percent = 0` untuk pembatalan `≥ 24 jam` sebelum jadwal dan `50` untuk `< 24 jam`.
  - `POST /api/v1/reservations/{code}/cancel` mengubah status ke `cancelled` dan melepas meja.
  - `PATCH /api/v1/reservations/{code}/reschedule` pada H-24 berhasil memindahkan jadwal/meja dan menaikkan `reschedule_count` menjadi `1/1`.
- **Admin Bookings & QR Check-in (`BE-017`)**: Staf dapat memfilter `GET /api/v1/admin/bookings`, melihat detail, melakukan transisi status valid (`upcoming` → `seated` → `completed` atau `no_show`), serta melakukan `POST /api/v1/admin/check-in` dengan payload QR/booking code valid.

### 2. Edge & Error Path
- Percobaan reschedule ke-2 (`reschedule_count >= 1`) atau `< 24 jam` sebelum jadwal ditolak (`422` / business rule error).
- Transisi status ilegal di Admin (mis. `cancelled` → `seated` atau `completed` → `upcoming`) ditolak oleh state machine.
- QR Check-in untuk reservasi yang belum lunas (`pending_payment`), sudah `cancelled`/`expired`, atau sudah `seated` ditolak dengan pesan error jelas.
- Pembuatan reservasi dengan `hold_id` kedaluwarsa ditolak.

### 3. Security, Anti-IDOR & RBAC
- **Anti-IDOR Guest Self-Service**: `GET /reservations/{code}`, `cancel-preview`, `cancel`, dan `reschedule` **wajib menolak** (`401`/`403`) request tanpa sesi pemilik reservasi, header `X-Guest-Access-Token` valid, atau `contact` terverifikasi.
- **Walk-in Role Guard**: `POST /api/v1/reservations` dengan `source: 'walk_in'` oleh guest atau user `customer` wajib ditolak dengan `403 FORBIDDEN` (hanya staf `admin|staff|host` yang diizinkan).
- **Rate Limit Lookup**: `POST /api/v1/reservations/lookup` dilindungi throttle ketat (`429 RATE_LIMITED`) untuk mencegah brute-force `booking_code`.
- **Portal Isolation**: Seluruh endpoint `/api/v1/admin/bookings*` dan `/api/v1/admin/check-in` menolak guest (`401`) dan `customer` (`403`).

## Perintah Verifikasi

```bash
cd backend
php artisan test --filter="Reservation|Booking|CheckIn"
./vendor/bin/pint --test
./vendor/bin/phpstan analyse --configuration=phpstan.neon
```

## Acceptance Criteria

- [ ] Seluruh 7 status kanonik (`pending_payment`, `upcoming`, `seated`, `completed`, `no_show`, `cancelled`, `expired`) konsisten tanpa status `'confirmed'`.
- [ ] Aturan `DG-2` terverifikasi penuh: cancel gratis `≥ 24 jam`, fee 50% `< 24 jam`, reschedule H-24 max 1x.
- [ ] Anti-IDOR (`ReservationAccessAuthorizer`) dan walk-in role guard (`403 FORBIDDEN` bagi non-staff) lulus 100% uji keamanan.
- [ ] Admin Bookings state machine dan QR Check-in (`POST /api/v1/admin/check-in`) teruji untuk skenario valid maupun invalid.
- [ ] PHPUnit, Laravel Pint (`--test`), dan PHPStan Level 8 lulus 100%.
