# 017 — [BE-4.4] Admin Bookings Management, State Machine Status (`A2–A4`) & QR Ticket Check-In (`A12`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-4.4` |
| **Fase** | Fase 4 — Modul Reservation, Guest Self-Service & Admin Operasional |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`004-be-rbac-roles-portal-isolation-middleware.md`](./004-be-rbac-roles-portal-isolation-middleware.md) (`BE-0.4`), [`014-be-reservation-core-creation-walkin-authz.md`](./014-be-reservation-core-creation-walkin-authz.md) (`BE-4.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (filter per `branch_id`), **`DG-4` [Locked]** (`A2–A4`, `A12`), `Frontend` (`FE-6.3`, `FE-6.5`) |
| **Referensi** | `backend/app/Modules/Reservation/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security) |
| **Pasangan Result** | `docs/result/backend/017-be-admin-bookings-status-qr-checkin.md` |

---

## Tujuan & Konteks Singkat

Menyediakan seluruh endpoint operasional reservasi untuk Admin & Host Portal: daftar & filter bookings harian (`A2`), detail booking (`A3–A4`), transisi status berbasis state machine ketat (`Upcoming → Seated → Completed`, `No-Show`, `Cancelled`), serta validasi & eksekusi **QR Ticket Check-In** (`A12`) dengan proteksi anti double-scan (`AE1`).

## Scope & Non-Scope

### In Scope
- 4 Endpoint Admin di modul `Reservation` (`auth:sanctum` + `staff.only`):
  - `GET /api/v1/admin/bookings`: daftar paginated reservasi dengan filter `branch_id` (default `user->assigned_branch_id ?? 'senopati'`, mendukung `all` untuk role `admin`), `status` (`all|pending_payment|upcoming|seated|completed|no_show|cancelled|expired`), `date` (`YYYY-MM-DD`), dan `search` (`booking_code`, `guest_name`, `guest_whatsapp`).
  - `GET /api/v1/admin/bookings/{code}`: detail lengkap `ReservationDetail`.
  - `PATCH /api/v1/admin/bookings/{code}/status`: transisi status via `ReservationStateMachine` yang menegakkan matriks transisi legal:
    - `upcoming` → `seated` (mengisi `checked_in_at = now()`), `no_show`, `cancelled`
    - `seated` → `completed`
    - `pending_payment` → `cancelled`
    - Transisi lain (mis. `completed → seated`, `cancelled → seated`, `no_show → completed`) ditolak **`422`** (`INVALID_STATE_TRANSITION`).
    - Jika transisi ke `cancelled` dan `payment_status === 'paid'`, hitung refund (`100%` atau sesuai kebijakan admin cancel) & simpan `reason`.
  - `POST /api/v1/admin/check-in`:
    - Request `QrCheckInRequest`: `{ qr_code }` (menerima baik payload QR `DINEBOOK:DB-2026-8412:...` maupun input manual kode booking `DB-2026-8412`).
    - Dalam `DB::transaction()` + `lockForUpdate()`:
      - Parse `qr_code` (verifikasi HMAC bila format `DINEBOOK:...`, atau lookup langsung `booking_code` uppercase).
      - Bila tidak ditemukan → `404` (`INVALID_TICKET` untuk layar `AE1`).
      - Bila sudah `seated`/`completed` atau `checked_in_at !== null` → `409` (`ALREADY_CHECKED_IN` untuk layar `AE1`).
      - Bila status bukan `upcoming` (mis. `pending_payment`, `cancelled`, `expired`, `no_show`) → `422` (`INVALID_TICKET` dengan pesan jelas mengapa tiket tidak dapat check-in).
      - Bila valid → ubah `status = 'seated'`, set `checked_in_at = now()`, kembalikan `ReservationDetail` terbaru.
- Feature tests mencakup state machine legal & ilegal, QR payload valid + manual code valid, double check-in ditolak `409`, tiket belum bayar/batal ditolak `422`, dan isolasi `customer` (`403`).

### Out of Scope / Non-Scope
- Pembuatan reservasi Walk-in (`POST /api/v1/reservations` dengan `source=walk_in` sudah dicakup di [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md)).
- Analitik dashboard (`BE-5.5`).

## Target File

- **Create**:
  - `backend/app/Modules/Reservation/Domain/Services/ReservationStateMachine.php`
  - `backend/app/Modules/Reservation/Application/Actions/ListAdminBookingsAction.php`
  - `backend/app/Modules/Reservation/Application/Actions/UpdateAdminBookingStatusAction.php`
  - `backend/app/Modules/Reservation/Application/Actions/QrCheckInAction.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Controllers/AdminBookingController.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/AdminBookingListQueryRequest.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/AdminUpdateReservationStatusRequest.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/QrCheckInRequest.php`
  - `backend/tests/Feature/Reservation/AdminBookingsAndCheckInTest.php`
- **Modify**:
  - `backend/app/Modules/Reservation/Infrastructure/Routes/reservations.php`

## Kontrak Data, API & Keamanan

- **Endpoint API (`auth:sanctum`, `staff.only`)**:
  - `GET /api/v1/admin/bookings` (`throttle:120,1`) → `ApiResponse::paginated()`
  - `GET /api/v1/admin/bookings/{code}` (`throttle:120,1`)
  - `PATCH /api/v1/admin/bookings/{code}/status` (`throttle:60,1`)
  - `POST /api/v1/admin/check-in` (`throttle:60,1`)
- **Keamanan**:
  - `lockForUpdate()` pada `QrCheckInAction` mencegah race condition saat dua perangkat host memindai tiket yang sama secara bersamaan.
  - Staff non-admin yang terikat `assigned_branch_id` secara default hanya melihat bookings cabangnya (sementara `admin` dapat memilih cabang mana saja).

## Spesifikasi Teknis Detail

1. Implementasikan `ReservationStateMachine::assertCanTransition(ReservationStatus $from, ReservationStatus $to): void`.
2. Pada `QrCheckInAction`, dukung input payload terstruktur `DINEBOOK:{booking_code}:{sig}` (verifikasi signature) dan fallback kode manual `DB-YYYY-NNNN`.
3. Pastikan seluruh query eager-load `['branch', 'table.area', 'items']`.

## Acceptance Criteria

- [ ] Transisi `upcoming → seated → completed`, `upcoming → no_show`, dan `upcoming → cancelled` berfungsi penuh; transisi ilegal mengembalikan `422 INVALID_STATE_TRANSITION`.
- [ ] `POST /api/v1/admin/check-in` berhasil mengubah `upcoming` menjadi `seated` + mengisi `checked_in_at`, dan scan kedua langsung ditolak `409 ALREADY_CHECKED_IN`.
- [ ] Customer ditolak `403 FORBIDDEN` pada seluruh endpoint `/api/v1/admin/*`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="AdminBookingsAndCheckInTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test admin bookings, state machine, & QR check-in hijau; PHPStan Level 8 0 error; Pint 0 diff.
