# 013 — [BE-3.2] Temporary Table Hold 15 Menit (`lockForUpdate()`) & Auto-Release Queue/Scheduler

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-3.2` |
| **Fase** | Fase 3 — Modul Floor Plan, Pessimistic Locking & Temporary Hold |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`012-be-floor-plan-schema-availability.md`](./012-be-floor-plan-schema-availability.md) (`BE-3.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-2` [Locked]** (Temporary Hold tepat **15 menit**), **`ADR-0002`** (`lockForUpdate()` + Redis Queue/Scheduler auto-release), `Frontend` (`FE-4.5` `M5f`/`M6`) |
| **Referensi** | `backend/app/Modules/FloorPlan/`, `backend/routes/console.php`, [`docs/PRD.md`](../../PRD.md#adr-0002-pessimistic-locking-and-temporary-hold-for-double-booking-prevention), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#d-floor-planschemats-locked--dg-2-svg-718300) |
| **Pasangan Result** | `docs/result/backend/013-be-floor-plan-pessimistic-hold-scheduler.md` |

---

## Tujuan & Konteks Singkat

Mengimplementasikan mekanisme penguncian meja sementara (**Temporary Hold 15 menit**) melalui `POST /api/v1/floor-plan/holds` menggunakan database transaction dengan **pessimistic locking (`lockForUpdate()`)** untuk mencegah double-booking konkuren, dipadukan dengan background job & Laravel Scheduler (`booking:release-expired-holds`) yang secara otomatis melepas hold kedaluwarsa.

## Scope & Non-Scope

### In Scope
- Endpoint `POST /api/v1/floor-plan/holds`:
  - Validasi `CreateTableHoldRequest` (`table_id` UUID exists & `is_active = true`, `date` `>= today`, `start_time` `HH:MM` kelipatan 30 menit & dalam jam operasional cabang, `party_size` `1..20`).
  - Di dalam `DB::transaction()`:
    1. Pessimistic lock pada baris `dining_tables`: `DiningTable::query()->whereKey($tableId)->lockForUpdate()->firstOrFail()`.
    2. Cek `capacity >= party_size` (jika kurang → `422 VALIDATION_ERROR`).
    3. Cek tidak ada overlap `table_holds` aktif (`status = 'active'` & `expires_at > now()`) dengan `lockForUpdate()` dan tidak ada overlap reservasi aktif via `ActiveSlotOccupancyProviderInterface` (jika bentrok → lempar `ConflictException` `409` dengan `error_code = 'TABLE_UNAVAILABLE'`).
    4. Buat record `table_holds` dengan `expires_at = now()->addMinutes(config('booking.hold_minutes', 15))` dan `end_time = start_time + config('booking.dining_duration_minutes', 120)`.
  - Return `201 Created` dengan `TableHoldResponse`: `{ hold_id, table_id, expires_at }` (ISO-8601).
- Kontrak `TableHoldServiceInterface` + `TableHoldService` (agar modul `Reservation` di `BE-4.1` bisa memvalidasi, mengonversi `status = 'converted'`, atau melepas `status = 'released'` sebuah hold secara atomik di dalam transaksi yang sama).
- Background Auto-Release (`ADR-0002`):
  - `ReleaseExpiredTableHoldsJob` (`ShouldQueue`, idempotent) yang menandai seluruh `table_holds` dengan `status = 'active'` dan `expires_at <= now()` menjadi `status = 'expired'` serta memicu domain event `TableHoldExpired` (untuk didengarkan modul `Reservation` guna menandai reservasi `pending_payment` yang kedaluwarsa).
  - Artisan Command `booking:release-expired-holds` + registrasi jadwal `Schedule::command('booking:release-expired-holds')->everyMinute()->withoutOverlapping()` di `backend/routes/console.php`.
- Feature & Unit tests untuk hold 15 menit, double-booking rejection (`409`), capacity check (`422`), dan eksekusi job/command auto-release setelah `Carbon::setTestNow(+16 minutes)`.

### Out of Scope / Non-Scope
- Transisi status reservasi `pending_payment → expired` oleh listener `TableHoldExpired` (di-wire pada [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md)).

## Target File

- **Create**:
  - `backend/app/Modules/FloorPlan/Application/Contracts/TableHoldServiceInterface.php`
  - `backend/app/Modules/FloorPlan/Application/Services/TableHoldService.php`
  - `backend/app/Modules/FloorPlan/Application/Events/TableHoldExpired.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Jobs/ReleaseExpiredTableHoldsJob.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Console/ReleaseExpiredHoldsCommand.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Http/Requests/CreateTableHoldRequest.php`
  - `backend/tests/Feature/FloorPlan/TableHoldConcurrencyTest.php`
- **Modify**:
  - `backend/app/Modules/FloorPlan/Infrastructure/Http/Controllers/FloorPlanController.php` *(tambah `createHold()`)*
  - `backend/app/Modules/FloorPlan/Infrastructure/Providers/FloorPlanModuleServiceProvider.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Routes/floor_plan.php`
  - `backend/routes/console.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `POST /api/v1/floor-plan/holds` *(Public / optional Sanctum, `throttle:30,1`)*
  - Request: `{ table_id, date, start_time, party_size }`.
  - Response `201`: `{ status: "success", message: "Table held for 15 minutes", data: { hold_id, table_id, expires_at } }`.
- **Keamanan & Anti-Abuse**:
  - Rate limit `throttle:30,1` mencegah bot mengunci seluruh meja (*inventory hoarding*).
  - Validasi waktu mencegah pembuatan hold pada tanggal/jam yang sudah lewat.
- **Decision Gates**: Mengunci `DG-2` (durasi hold tepat **15 menit** dari `config('booking.hold_minutes')`).

## Spesifikasi Teknis Detail

1. Implementasikan `TableHoldService::acquireHold(...)` di dalam `DB::transaction(..., 3)` (3x retry otomatis bila terjadi deadlock MariaDB) dengan `lockForUpdate()` pada `dining_tables` dan pengecekan irisan `table_holds` + `ActiveSlotOccupancyProviderInterface`.
2. Pastikan TTL tepat `15` menit dari `config('booking.hold_minutes', 15)`.
3. Sediakan method `validateAndConsumeHold(string $holdId, string $tableId, string $date, string $startTime): TableHold` dan `releaseHold(string $holdId): void` di `TableHoldServiceInterface` untuk konsumsi `Reservation`.
4. Buat `ReleaseExpiredTableHoldsJob` & command `booking:release-expired-holds` yang mendukung `--sync` untuk eksekusi instan pada test dan default dispatch ke queue `default`/Redis.
5. Daftarkan schedule `->everyMinute()->withoutOverlapping()` di `backend/routes/console.php`.

## Acceptance Criteria

- [ ] `POST /api/v1/floor-plan/holds` mengembalikan `201` dengan `expires_at` tepat `+15 menit` dan langsung mengubah status meja menjadi `held` pada `GET /api/v1/floor-plan/availability`.
- [ ] Request hold kedua pada meja & irisan slot 2 jam yang sama ditolak `409 CONFLICT` (`TABLE_UNAVAILABLE`, `"errors":{}`).
- [ ] Hold dengan `party_size > table.capacity` ditolak `422`.
- [ ] Setelah waktu melewati 15 menit dan `php artisan booking:release-expired-holds --sync` dijalankan, hold berubah menjadi `expired` dan meja dapat di-hold kembali.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="TableHoldConcurrencyTest|FloorPlanAvailabilityTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test pessimistic locking, overlap rejection, & scheduler expiry hijau; PHPStan Level 8 0 error; Pint 0 diff.
