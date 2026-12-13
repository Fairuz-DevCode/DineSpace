# 015 — [BE-4.2] Riwayat Customer (`GET /reservations`), Guest Lookup (`POST /reservations/lookup`) & Detail

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-4.2` |
| **Fase** | Fase 4 — Modul Reservation, Guest Self-Service & Admin Operasional |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`005-be-auth-refactor-envelope-snake-case-identifier.md`](./005-be-auth-refactor-envelope-snake-case-identifier.md) (`BE-1.1`), [`014-be-reservation-core-creation-walkin-authz.md`](./014-be-reservation-core-creation-walkin-authz.md) (`BE-4.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`ADR-0003`** (Hybrid Guest Booking + anti-enumerasi lookup + `guest_access_token`), `Frontend` (`FE-5.2` `M13`/`E6`, `FE-5.4` `M14–M15`) |
| **Referensi** | `backend/app/Modules/Reservation/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security) |
| **Pasangan Result** | `docs/result/backend/015-be-reservation-history-guest-lookup-access-token.md` |

---

## Tujuan & Konteks Singkat

Menyediakan mekanisme akses reservasi yang aman terhadap IDOR untuk kedua tipe pengguna (Customer login & Guest tanpa akun): riwayat reservasi Customer (`GET /api/v1/reservations`), Guest Lookup terproteksi rate limit yang menerbitkan **`guest_access_token`** (`POST /api/v1/reservations/lookup`), serta detail E-Ticket (`GET /api/v1/reservations/{code}`) yang dijaga middleware/guard `EnsureReservationAccess`.

## Scope & Non-Scope

### In Scope
- Guard/Middleware reusable **`EnsureReservationAccess`** (atau `ReservationAccessAuthorizer` service yang dipakai juga oleh `BE-4.3` & `BE-5.1`):
  - Mengizinkan akses ke sebuah `Reservation` **hanya jika** salah satu terpenuhi:
    1. Request terautentikasi Sanctum sebagai user yang merupakan pemilik `$reservation->user_id === $user->id`.
    2. Request terautentikasi Sanctum sebagai Staff (`$user->isStaff()`).
    3. Request membawa header **`X-Guest-Access-Token`** (atau query/body fallback eksplisit jika disepakati, utama: header `X-Guest-Access-Token`) yang lolos `GuestAccessTokenService::verify($reservation, $token)` via `hash_equals()`.
  - Jika tidak ada yang terpenuhi → tolak **`403 FORBIDDEN`** (atau `401 UNAUTHORIZED` bila tidak membawa kredensial maupun guest token sama sekali).
- 3 Endpoint baru di modul `Reservation`:
  - `GET /api/v1/reservations` (`auth:sanctum`): mengembalikan daftar paginated (`ApiResponse::paginated()`) reservasi milik `$request->user()->id` dengan filter `status` (termasuk alias tab UI: `all`, `upcoming`, `completed`, `cancelled`), `search` (`booking_code`, nama cabang, kode meja), `page`, `per_page` (max 50), terurut terbaru.
  - `POST /api/v1/reservations/lookup` (Public + **`throttle:10,1`**): menerima `{ booking_code, contact }` (`GuestLookupRequest`), memverifikasi kecocokan `booking_code` (case-insensitive trim) dan `contact` terhadap `guest_email` (case-insensitive) ATAU `guest_whatsapp` (setelah `PhoneNormalizer::normalize()`). Jika tidak cocok → kembalikan `404 RESOURCE_NOT_FOUND` dengan pesan generik `'Reservation not found for the provided booking code and contact.'` (anti-enumerasi). Jika cocok → terbitkan/rotasi `guest_access_token` segar, simpan hash-nya, dan kembalikan `ReservationDetail` + `guest_access_token`.
  - `GET /api/v1/reservations/{code}`: terproteksi `EnsureReservationAccess`, mengembalikan `ReservationDetail` (E-Ticket `M13`/`M15`).
- Feature tests lengkap mencakup IDOR protection (customer B tidak bisa membaca booking customer A; guest tanpa token / token salah ditolak; guest dengan token hasil `lookup` sukses `200`; rate limit `429` pada lookup berulang).

### Out of Scope / Non-Scope
- Aksi mutasi Cancel/Refund & Reschedule (dikerjakan pada [`BE-4.3`](./016-be-reservation-cancel-refund-reschedule.md)).

## Target File

- **Create**:
  - `backend/app/Modules/Reservation/Application/Services/ReservationAccessAuthorizer.php`
  - `backend/app/Modules/Reservation/Application/Actions/ListCustomerReservationsAction.php`
  - `backend/app/Modules/Reservation/Application/Actions/LookupGuestReservationAction.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/ReservationListQueryRequest.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/GuestLookupRequest.php`
  - `backend/tests/Feature/Reservation/ReservationHistoryAndLookupTest.php`
- **Modify**:
  - `backend/app/Modules/Reservation/Infrastructure/Http/Controllers/ReservationController.php`
  - `backend/app/Modules/Reservation/Infrastructure/Routes/reservations.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `GET /api/v1/reservations` (`auth:sanctum`, `throttle:120,1`) → `ApiResponse::paginated()`
  - `POST /api/v1/reservations/lookup` (Public, **`throttle:10,1`**) → `ApiResponse::success()` dengan `ReservationDetail` + `guest_access_token`
  - `GET /api/v1/reservations/{code}` (`ReservationAccessAuthorizer`, `throttle:120,1`) → `ApiResponse::success()`
- **Keamanan (Anti-IDOR & Anti-Enumerasi)**:
  - Mengetahui `booking_code` saja **tidak cukup** untuk membaca `GET /api/v1/reservations/{code}` tanpa Sanctum owner token atau `X-Guest-Access-Token` valid.
  - Kegagalan `lookup` (baik kode salah maupun kontak salah) selalu menghasilkan status `404` & pesan identik.

## Spesifikasi Teknis Detail

1. Implementasikan `ReservationAccessAuthorizer::authorize(Request $request, Reservation $reservation): void` yang mendukung autentikasi opsional via `$request->user('sanctum')` serta validasi header `X-Guest-Access-Token`.
2. Pada `LookupGuestReservationAction`, normalisasi `booking_code = strtoupper(trim($code))` dan bandingkan `contact` terhadap `strtolower($reservation->guest_email)` atau `PhoneNormalizer::normalize($contact) === $reservation->guest_whatsapp`.
3. Eager-load `['branch', 'table.area', 'items']` pada list pagination dan detail agar bebas `LazyLoadingViolationException`.
4. Daftarkan route `POST /api/v1/reservations/lookup` **sebelum** route dinamis `GET /api/v1/reservations/{code}`.

## Acceptance Criteria

- [ ] Customer login melihat hanya riwayat reservasinya sendiri (paginated, filter `status` & `search`).
- [ ] `POST /api/v1/reservations/lookup` menerima kecocokan email maupun WA (`08xx` / `+628xx`), mengembalikan `ReservationDetail` + `guest_access_token`, dan mengembalikan `404` generik bila tidak cocok.
- [ ] `GET /api/v1/reservations/{code}` berhasil dengan owner Sanctum token atau `X-Guest-Access-Token` valid, dan ditolak `401`/`403` bila token tidak valid atau milik user lain.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="ReservationHistoryAndLookupTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test history, lookup, anti-IDOR, & rate-limit hijau; PHPStan Level 8 0 error; Pint 0 diff.
