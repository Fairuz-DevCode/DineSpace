# 014 — [BE-4.1] Modul `Reservation` Core Creation, Pricing Engine, `guest_access_token` & Otorisasi `walk_in`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-4.1` |
| **Fase** | Fase 4 — Modul Reservation, Guest Self-Service & Admin Operasional |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`004-be-rbac-roles-portal-isolation-middleware.md`](./004-be-rbac-roles-portal-isolation-middleware.md) (`BE-0.4`), [`008-be-menu-domain-client-catalog.md`](./008-be-menu-domain-client-catalog.md) (`BE-2.2`), [`010-be-voucher-domain-client-validation.md`](./010-be-voucher-domain-client-validation.md) (`BE-2.4`), [`013-be-floor-plan-pessimistic-hold-scheduler.md`](./013-be-floor-plan-pessimistic-hold-scheduler.md) (`BE-3.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (`branch_id` pada reservation), **`DG-2` [Locked]** (hold 15m, deposit Rp 50.000 vs waive pre-order, max reschedule 1), `ADR-0002` (`lockForUpdate()`), `ADR-0003` (`guest_access_token` + hybrid auth), `Frontend` (`FE-4.5`, `FE-6.4` Walk-in) |
| **Referensi** | `backend/app/Modules/FloorPlan/`, `backend/app/Modules/Menu/`, `backend/app/Modules/Voucher/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security) |
| **Pasangan Result** | `docs/result/backend/014-be-reservation-core-creation-walkin-authz.md` |

---

## Tujuan & Konteks Singkat

Membangun inti modul **`Reservation`** (`POST /api/v1/reservations`) dengan engine kalkulasi harga server-side (Table Deposit Rp 50.000 vs Pre-order Menu waive deposit + diskon voucher deterministik), penguncian atomik meja (`lockForUpdate()`), penerbitan **`guest_access_token`** untuk self-service tamu tanpa login, serta penegakan **otorisasi `source=walk_in`** (wajib staf terautentikasi — guest/customer ditolak `403 FORBIDDEN`).

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/Reservation/` + registrasi `ReservationModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
- PHP 8.3 Backed Enums:
  - `ReservationStatus`: `pending_payment`, `upcoming`, `seated`, `completed`, `no_show`, `cancelled`, `expired`
  - `PaymentStatus`: `pending`, `paid`, `expired`, `cancelled`, `refunded`
  - `BookingType`: `table_deposit`, `preorder_menu`
  - `ReservationSource`: `online`, `walk_in`
- Migrations:
  - `reservations`: `id` (UUID PK), `booking_code` (`string(20)` unique mis. `DB-2026-8412`), `branch_id` (FK), `user_id` (nullable FK → `users.id`), `table_id` (UUID FK → `dining_tables.id`), `hold_id` (nullable UUID FK → `table_holds.id`), `voucher_id` (nullable UUID FK → `vouchers.id`), `status` (`varchar(25)`), `payment_status` (`varchar(20)`), `booking_type` (`varchar(20)`), `source` (`varchar(20)`), `date` (`date`), `start_time` (`string(5)`), `end_time` (`string(5)`), `party_size` (`unsignedTinyInteger`), `guest_name`, `guest_email` (nullable), `guest_whatsapp`, `dietary_tags` (`json`), `kitchen_notes` (`string(250)`, nullable), `subtotal` (`unsignedInteger`), `deposit_amount` (`unsignedInteger`), `deposit_waived` (`boolean`), `voucher_code` (`string(32)`, nullable), `discount_amount` (`unsignedInteger`), `total_amount` (`unsignedInteger`), `refunded_amount` (`unsignedInteger`, default `0`), `payment_method_label` (`string(80)`, nullable), `qr_payload` (`string(255)`), `guest_access_token_hash` (`string(64)`, nullable), `reschedule_count` (`unsignedTinyInteger`, default `0`), `max_reschedules` (`unsignedTinyInteger`, default `1`), `hold_expires_at` (`timestamp`, nullable), `checked_in_at` (`timestamp`, nullable), `cancelled_at` (`timestamp`, nullable), `cancellation_reason_category` (`string(32)`, nullable), `cancellation_reason_note` (`string(250)`, nullable), timestamps; composite indexes `(table_id, date, status)`, `(branch_id, date, status)`, `(user_id, created_at)`.
  - `reservation_items`: `id` (UUID PK), `reservation_id` (UUID FK cascadeOnDelete), `menu_item_id` (UUID FK → `menu_items.id`), `item_name_snapshot`, `image_url_snapshot` (nullable), `unit_price` (`unsignedInteger`), `quantity` (`unsignedSmallInteger`), `subtotal` (`unsignedInteger`), `item_note` (`string(150)`, nullable), timestamps.
- Implementasi & binding **`ReservationSlotOccupancyProvider implements ActiveSlotOccupancyProviderInterface`** di `ReservationModuleServiceProvider` (menggantikan `NullSlotOccupancyProvider` dari `BE-3.1` sehingga `FloorPlan` kini mendeteksi konflik reservasi aktif tanpa ketergantungan sirkular — ADR-0001).
- Listener `ExpireUnpaidReservationsOnHoldExpired` pada event `TableHoldExpired` (`BE-3.2`) + query expiry untuk reservasi `pending_payment` yang melewati `hold_expires_at` → `status = 'expired'`, `payment_status = 'expired'`.
- `GuestAccessTokenService`: menerbitkan random token 64-char hex, menyimpan SHA-256 hash di `guest_access_token_hash`, dan memverifikasi via `hash_equals()`.
- Endpoint `POST /api/v1/reservations`:
  - **Otorisasi `walk_in` wajib**: cek `if ($source === ReservationSource::WALK_IN)` → panggil `$user = $request->user('sanctum')`; jika `null` atau `! $user->isStaff()` → lempar `ForbiddenException` **`403 FORBIDDEN`** (`'Walk-in reservations can only be created by authorized staff.'`).
  - **Transaksi Atomik (`DB::transaction` + `lockForUpdate()`)**:
    1. Lock `dining_tables`, cek `branch_id` cocok dengan meja & `capacity >= party_size`.
    2. Jika `hold_id` dikirim: validasi & kunci hold (aktif, belum expired, cocok meja/tanggal/jam); jika tidak dikirim: pastikan tidak ada overlap hold/reservasi lain, lalu buat hold internal 15 menit (atau langsung set `hold_expires_at = now()->addMinutes(15)`).
    3. Validasi `booking_type`:
       - `preorder_menu`: wajib minimal 1 `preorder_items`, semua item aktif & `is_available = true` & milik `branch_id` sama; `deposit_amount = 0`, `deposit_waived = true`, `subtotal = sum(unit_price * qty)`.
       - `table_deposit`: `preorder_items` harus kosong; `deposit_amount = config('booking.table_deposit_amount', 50000)`, `deposit_waived = false`, `subtotal = 0`.
    4. Jika `voucher_code` dikirim: validasi melalui `VoucherServiceInterface` terhadap base amount (`preorder_menu` → `subtotal`, `table_deposit` → `deposit_amount`); bila tidak valid → `422 VALIDATION_ERROR`.
    5. Hitung `total_amount = max(0, ($depositWaived ? $subtotal : $depositAmount) - $discountAmount)`.
    6. Generate `booking_code` unik `DB-YYYY-NNNN` (retry collision safe), `qr_payload` (`DINEBOOK:{booking_code}:{hmac_short}`), dan `guest_access_token` (disertakan pada payload response `201` untuk guest/self-service).
- `ReservationDetailResource` yang memetakan lengkap struktur `ReservationDetailSchema` (nested `table`, `guest`, `preorder_items`, `pricing`, `can_reschedule`, `can_cancel`, `guest_access_token` hanya saat baru diterbitkan).

### Out of Scope / Non-Scope
- Endpoint list riwayat, guest lookup, cancel/reschedule (dikerjakan pada [`BE-4.2`](./015-be-reservation-history-guest-lookup-access-token.md) & [`BE-4.3`](./016-be-reservation-cancel-refund-reschedule.md)).
- Endpoint Admin bookings & QR check-in (dikerjakan pada [`BE-4.4`](./017-be-admin-bookings-status-qr-checkin.md)).

## Target File

- **Create**:
  - `backend/app/Modules/Reservation/Domain/Enums/ReservationStatus.php`
  - `backend/app/Modules/Reservation/Domain/Enums/PaymentStatus.php`
  - `backend/app/Modules/Reservation/Domain/Enums/BookingType.php`
  - `backend/app/Modules/Reservation/Domain/Enums/ReservationSource.php`
  - `backend/app/Modules/Reservation/Database/Migrations/2026_12_23_000007_create_reservations_tables.php`
  - `backend/app/Modules/Reservation/Database/Factories/ReservationFactory.php`
  - `backend/app/Modules/Reservation/Infrastructure/Models/Reservation.php`
  - `backend/app/Modules/Reservation/Infrastructure/Models/ReservationItem.php`
  - `backend/app/Modules/Reservation/Application/Services/GuestAccessTokenService.php`
  - `backend/app/Modules/Reservation/Application/Services/BookingCodeGenerator.php`
  - `backend/app/Modules/Reservation/Application/Services/ReservationSlotOccupancyProvider.php`
  - `backend/app/Modules/Reservation/Application/Actions/CreateReservationAction.php`
  - `backend/app/Modules/Reservation/Application/Listeners/ExpireUnpaidReservationsListener.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Controllers/ReservationController.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Requests/CreateReservationRequest.php`
  - `backend/app/Modules/Reservation/Infrastructure/Http/Resources/ReservationDetailResource.php`
  - `backend/app/Modules/Reservation/Infrastructure/Providers/ReservationModuleServiceProvider.php`
  - `backend/app/Modules/Reservation/Infrastructure/Routes/reservations.php`
  - `backend/tests/Feature/Reservation/CreateReservationTest.php`
- **Modify**:
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `POST /api/v1/reservations` *(Public untuk `source=online`; wajib `auth:sanctum` + `staff` untuk `source=walk_in`; `throttle:30,1`)* → `201 Created`.
- **Keamanan**:
  - **Otorisasi `walk_in`**: Guest maupun akun ber-role `customer` yang mengirim `source: "walk_in"` wajib ditolak `403 FORBIDDEN`.
  - **Server-side Pricing**: Harga menu selalu diambil dari DB `menu_items.price` (snapshot ke `reservation_items.unit_price`), tidak pernah menerima harga/diskon dari client.
  - **`guest_access_token`**: Plain token 64-char hanya dikembalikan pada response `201` (dan nanti saat `lookup`), sedangkan DB hanya menyimpan SHA-256 hash.
  - Eager-load `['branch', 'table.area', 'items']` sebelum membangun `ReservationDetailResource`.

## Spesifikasi Teknis Detail

1. Buat 4 enum, migration `reservations` & `reservation_items`, model `Reservation` & `ReservationItem` (`HasUuids`).
2. Bind `ActiveSlotOccupancyProviderInterface` ke `ReservationSlotOccupancyProvider` di `ReservationModuleServiceProvider` agar modul `FloorPlan` otomatis mempertimbangkan reservasi aktif (`pending_payment`, `upcoming`, `seated`).
3. Implementasikan `CreateReservationAction` dalam `DB::transaction(..., 3)` dengan validasi otorisasi `walk_in`, `lockForUpdate()`, verifikasi `hold_id` / ketersediaan slot, snapshot harga menu, kalkulasi voucher, dan pembuatan `guest_access_token`.
4. Hitung field dinamis pada `ReservationDetailResource`: `can_cancel` (`in_array($status, ['pending_payment', 'upcoming'])`) dan `can_reschedule` (`$status === 'upcoming' && $reschedule_count < $max_reschedules && $slotStart->gte(now()->addHours(config('booking.free_cancel_hours', 24)))`).
5. Tulis feature test mencakup: (a) guest `table_deposit` Rp 50.000 + dapat `guest_access_token`; (b) customer `preorder_menu` + voucher `DINE15` (deposit waived = Rp 0); (c) item `Sold Out` ditolak `422`; (d) double-booking slot bentrok ditolak `409`; (e) guest/customer mengirim `source: 'walk_in'` ditolak `403`; (f) staff mengirim `source: 'walk_in'` sukses `201`.

## Acceptance Criteria

- [ ] `POST /api/v1/reservations` memproduksi `ReservationDetail` persis sesuai kontrak DTO (`booking_code`, nested `table`, `guest`, `preorder_items`, `pricing`, `qr_payload`, `guest_access_token`).
- [ ] Pre-order me-waive deposit (`deposit_amount = 0`, `deposit_waived = true`); table deposit mengenakan tepat `50000`.
- [ ] Guest atau `customer` yang mengirim `source = 'walk_in'` selalu menerima `403 FORBIDDEN`; hanya `admin|staff|host` yang diizinkan.
- [ ] `GET /api/v1/floor-plan/availability` langsung menandai meja yang baru di-book sebagai `reserved`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="CreateReservationTest|FloorPlanAvailabilityTest|TableHoldConcurrencyTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test penciptaan reservasi, pricing, `walk_in` authz, & integrasi floor plan hijau; PHPStan Level 8 0 error; Pint 0 diff.
