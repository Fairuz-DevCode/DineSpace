# 016 — [BE-4.3] Self-Service Cancel/Refund Preview & Reschedule H-24 Max 1x (`DG-2`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-4.3` |
| **Fase** | Fase 4 — Modul Reservation, Guest Self-Service & Admin Operasional |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`015-be-reservation-history-guest-lookup-access-token.md`](./015-be-reservation-history-guest-lookup-access-token.md) (`BE-4.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-2` [Locked]** (batal gratis ≥ 24 jam, < 24 jam fee 50%, reschedule H-24 max 1x), `ADR-0002` (`lockForUpdate()` saat reschedule), `Frontend` (`FE-5.4` `M15b`, `M16`, `M17`) |
| **Referensi** | `backend/app/Modules/Reservation/`, `backend/config/booking.php`, [`docs/PRD.md`](../../PRD.md#34-cancel-and-reschedule-policy-dg-2-locked), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security) |
| **Pasangan Result** | `docs/result/backend/016-be-reservation-cancel-refund-reschedule.md` |

---

## Tujuan & Konteks Singkat

Mengimplementasikan seluruh alur self-service pembatalan dan penjadwalan ulang reservasi untuk Customer maupun Guest (via `X-Guest-Access-Token`) dengan penegakan aturan kebijakan terkunci **`DG-2`**: batal gratis `≥ 24 jam` (0% fee, 100% refund), batal terlambat `< 24 jam` (fee 50%, estimasi refund 50%, ETA `3–5 business days`), dan reschedule maksimal `1x` sebelum H-24 dengan pessimistic locking pada meja baru.

## Scope & Non-Scope

### In Scope
- `CancellationPolicyService`:
  - Menghitung selisih waktu antara `now()` dan timestamp jadwal reservasi (`{date} {start_time}` pada timezone aplikasi).
  - Mengembalikan `CancelPreviewDTO`: `booking_code`, `is_late_cancellation` (`< free_cancel_hours`), `paid_amount` (`payment_status === 'paid' ? total_amount : 0`), `cancellation_fee_percent` (`0` atau `50`), `cancellation_fee_amount` (`(int) floor($paidAmount * $feePercent / 100)`), `estimated_refund` (`$paidAmount - $feeAmount`), `refund_eta_label` (`'3–5 business days'`).
- 3 Endpoint Self-Service (seluruhnya terproteksi **`ReservationAccessAuthorizer`**):
  - `GET /api/v1/reservations/{code}/cancel-preview`: mengembalikan `CancelPreviewResponse`.
  - `POST /api/v1/reservations/{code}/cancel`:
    - Request `CancelReservationRequest`: `reason_category` (`change_of_plans|wrong_schedule|other`, optional), `reason_note` (max 250, optional).
    - Validasi status reservasi harus `pending_payment` atau `upcoming` (jika sudah `seated`/`completed`/`cancelled`/`expired`/`no_show` → `422 INVALID_STATE_TRANSITION`).
    - Dalam `DB::transaction()` + `lockForUpdate()`: hitung refund via `CancellationPolicyService`, set `status = 'cancelled'`, `cancelled_at = now()`, simpan alasan, set `refunded_amount = $preview->estimatedRefund` & `payment_status = 'refunded'` (jika sebelumnya `paid`) atau `'cancelled'` (jika sebelumnya `pending`), rilis hold terkait via `TableHoldServiceInterface`, dispatch event `ReservationCancelled`.
  - `PATCH /api/v1/reservations/{code}/reschedule`:
    - Request `RescheduleReservationRequest`: `table_id` (UUID), `date` (`YYYY-MM-DD >= today`), `start_time` (`HH:MM` kelipatan 30 menit).
    - Validasi aturan **`DG-2`**: status harus `upcoming`, `reschedule_count < max_reschedules` (1), dan waktu jadwal lama `>= 24 jam` dari `now()`. Jika melanggar → `422` dengan error code informatif (`RESCHEDULE_LIMIT_REACHED` / `RESCHEDULE_WINDOW_CLOSED`).
    - Dalam `DB::transaction()` + `lockForUpdate()` pada meja tujuan & reservasi: cek meja milik `branch_id` yang sama, `capacity >= party_size`, dan tidak ada overlap hold/reservasi aktif lain (mengecualikan reservasi ini sendiri bila jadwal baru masih di meja yang sama) → jika bentrok `409 CONFLICT` (`TABLE_UNAVAILABLE`). Update `table_id`, `date`, `start_time`, `end_time`, dan increment `reschedule_count` (`1`).
- Feature tests mencakup skenario ≥ 24 jam vs < 24 jam, reschedule 1x berhasil lalu percobaan ke-2 ditolak `422`, reschedule < H-24 ditolak `422`, konflik meja tujuan `409`, dan akses via `X-Guest-Access-Token` vs akses tidak sah `403`.

### Out of Scope / Non-Scope
- Pemanggilan API refund eksternal Midtrans secara sinkron (dicatat status `refunded` + event `ReservationCancelled` untuk sinkronisasi/rekonsiliasi di modul `Payment`).

## Target File

- **Create**:
  - `backend/app/Modules/Reservation/Application/Services/CancellationPolicyService.php`
  - `backend/app/Modules/Reservation/Application/Actions/CancelReservationAction.php`
  - `backend/app/Modules/Reservation/Application/Actions/RescheduleReservationAction.php`
  - `backend/app/Modules/Reservation/Application/Events/ReservationCancelled.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/CancelReservationRequest.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/RescheduleReservationRequest.php`
  - `backend/tests/Feature/Reservation/ReservationCancelAndRescheduleTest.php`
- **Modify**:
  - `backend/app/Modules/Reservation/Infrastructure/Http/Controllers/ReservationController.php`
  - `backend/app/Modules/Reservation/Infrastructure/Routes/reservations.php`

## Kontrak Data, API & Keamanan

- **Endpoint API (`ReservationAccessAuthorizer`)**:
  - `GET /api/v1/reservations/{code}/cancel-preview` (`throttle:60,1`)
  - `POST /api/v1/reservations/{code}/cancel` (`throttle:15,1`)
  - `PATCH /api/v1/reservations/{code}/reschedule` (`throttle:15,1`)
- **Keamanan**: Memverifikasi kepemilikan Customer atau `X-Guest-Access-Token` sebelum menampilkan preview refund maupun melakukan mutasi.

## Spesifikasi Teknis Detail

1. Ambil seluruh angka policy (`24`, `50`, `1`) secara eksklusif dari `config('booking.*')` (tidak hardcode).
2. Pastikan saat `reschedule`, meja tujuan berada di `branch_id` yang sama dengan reservasi awal (mencegah cross-branch tampering).
3. Pada test waktu (`≥ 24h` vs `< 24h`), gunakan `Carbon::setTestNow()` untuk memastikan pengujian deterministik lintas zona waktu.

## Acceptance Criteria

- [ ] `cancel-preview` mengembalikan `fee = 0%` saat jadwal ≥ 24 jam lagi dan `fee = 50%` saat jadwal < 24 jam lagi.
- [ ] `cancel` mengubah status → `cancelled`, mengisi `refunded_amount`, dan membuat slot meja lama kembali `available` di `GET /api/v1/floor-plan/availability`.
- [ ] `reschedule` berhasil 1x (menghasilkan `reschedule_count = 1`, `can_reschedule = false`), menolak percobaan ke-2 dengan `422`, menolak bila `< 24 jam` dengan `422`, dan menolak meja bentrok dengan `409`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="ReservationCancelAndRescheduleTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh skenario policy `DG-2` & concurrency reschedule hijau; PHPStan Level 8 0 error; Pint 0 diff.
