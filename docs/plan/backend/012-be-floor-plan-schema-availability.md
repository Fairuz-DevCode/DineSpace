# 012 — [BE-3.1] Modul `FloorPlan` Multi-Branch (Area, Table Koordinat SVG & `GET /api/v1/floor-plan/availability`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-3.1` |
| **Fase** | Fase 3 — Modul Floor Plan, Pessimistic Locking & Temporary Hold |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`001-be-feature-flags.md`](./001-be-feature-flags.md) (`BE-0.1`), [`007-be-branch-module-multi-branch.md`](./007-be-branch-module-multi-branch.md) (`BE-2.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (`branch_id` pada floor plan), **`DG-4` [Locked]** (Table Coordinate CRUD di Post-v1 di balik `table_coordinate_crud`), `ADR-0004` (10s polling), `ADR-0005` (coordinate SVG), `Frontend` (`FE-1.2`, `FE-4.4` `M5–M5e`) |
| **Referensi** | `backend/app/Modules/Branch/`, [`docs/PRD.md`](../../PRD.md#31-time-slots-and-dining-duration), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#d-floor-planschemats-locked--dg-2-svg-718300) |
| **Pasangan Result** | `docs/result/backend/012-be-floor-plan-schema-availability.md` |

---

## Tujuan & Konteks Singkat

Membangun modul domain **`FloorPlan`** multi-cabang mencakup struktur database `dining_areas`, `dining_tables` (berbasis koordinat 2D SVG `pos_x`, `pos_y`, `shape`), dan `table_holds`, serta endpoint real-time `GET /api/v1/floor-plan/availability` yang mendukung polling 10 detik dari Interactive 2D Floor Map (`M5`, `M16`, `A8`) dengan interval slot 30 menit dan durasi makan default 2 jam.

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/FloorPlan/` + registrasi `FloorPlanModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
- PHP 8.3 Backed Enums:
  - `DiningAreaCode`: `indoor`, `outdoor`, `vip`
  - `TableShape`: `round`, `square`, `rectangle`
  - `TableStatus`: `available`, `reserved`, `occupied`, `held`
  - `TableHoldStatus`: `active`, `converted`, `released`, `expired`
- Migrations:
  - `dining_areas`: `id` (UUID PK), `branch_id` (FK), `code` (`varchar(20)`), `name`, `floor_image_url` (nullable), `min_seats`, `max_seats`, `sort_order`, timestamps; unique `(branch_id, code)`.
  - `dining_tables`: `id` (UUID PK), `branch_id` (FK), `area_id` (UUID FK → `dining_areas.id`), `code` (`varchar(16)` mis. `T1`, `O3`, `V1`), `capacity` (`unsignedTinyInteger`), `shape` (`varchar(20)`), `pos_x` (`decimal(6,2)`), `pos_y` (`decimal(6,2)`), `width` (`decimal(6,2)`, nullable), `height` (`decimal(6,2)`, nullable), `is_active` (`boolean`, default `true`), timestamps; unique `(branch_id, code)`.
  - `table_holds`: `id` (UUID PK), `branch_id` (FK), `table_id` (UUID FK → `dining_tables.id`), `user_id` (nullable FK → `users.id`), `date` (`date`), `start_time` (`string(5)` `'HH:MM'`), `end_time` (`string(5)` `'HH:MM'`), `party_size` (`unsignedTinyInteger`), `status` (`varchar(20)`, default `'active'`), `expires_at` (`timestamp`), timestamps; composite index `(table_id, date, status, expires_at)`.
- `FloorAvailabilityService` & kontrak `FloorPlanServiceInterface`:
  - Generator slot 30 menit berdasarkan jam operasional cabang (`open_time` s.d. `close_time - 2 jam`, durasi makan 120 menit).
  - Deteksi overlap jadwal akurat: `existing.start_time < req_end_time AND existing.end_time > req_start_time`.
  - Evaluasi status real-time tiap meja pada `(branch_id, date, start_time..end_time)`:
    - `occupied` jika ada reservasi overlap berstatus `seated`.
    - `reserved` jika ada reservasi overlap berstatus `upcoming` atau `pending_payment`.
    - `held` jika ada `table_holds` overlap dengan `status = 'active'` dan `expires_at > now()` (mengisi field `held_until`).
    - `available` jika tidak ada overlap.
  - Menghitung `available_tables_count` pada setiap `AreaSummary` (memperhitungkan filter `party_size` jika dikirim) dan `available_count` pada setiap `TimeSlotOption`.
- Endpoint `GET /api/v1/floor-plan/availability` (query: `branch_id?`, `date`, `start_time`, `area?`, `party_size?`) mengembalikan `FloorAvailabilityResponse`.
- Catatan Post-v1 (`DG-4`): Endpoint Admin Table Coordinate CRUD **tidak dibuka di v1** (bila nanti ditambahkan di Post-v1, wajib dibungkus middleware `feature:table_coordinate_crud`).

### Out of Scope / Non-Scope
- Pembuatan temporary hold dengan `lockForUpdate()` & scheduler auto-release (dikerjakan pada [`BE-3.2`](./013-be-floor-plan-pessimistic-hold-scheduler.md)).
- Query terhadap tabel `reservations` yang belum dibuat di Fase 3 harus diabstraksi melalui kontrak `ActiveSlotOccupancyProviderInterface` (default null/empty implementation di Fase 3, lalu di-bind oleh modul `Reservation` pada [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md)) agar modul `FloorPlan` tetap teruji independen dan mematuhi ADR-0001!

## Target File

- **Create**:
  - `backend/app/Modules/FloorPlan/Domain/Enums/DiningAreaCode.php`
  - `backend/app/Modules/FloorPlan/Domain/Enums/TableShape.php`
  - `backend/app/Modules/FloorPlan/Domain/Enums/TableStatus.php`
  - `backend/app/Modules/FloorPlan/Domain/Enums/TableHoldStatus.php`
  - `backend/app/Modules/FloorPlan/Database/Migrations/2026_12_23_000006_create_floor_plan_tables.php`
  - `backend/app/Modules/FloorPlan/Database/Factories/DiningAreaFactory.php`
  - `backend/app/Modules/FloorPlan/Database/Factories/DiningTableFactory.php`
  - `backend/app/Modules/FloorPlan/Database/Factories/TableHoldFactory.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Models/DiningArea.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Models/DiningTable.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Models/TableHold.php`
  - `backend/app/Modules/FloorPlan/Application/Contracts/ActiveSlotOccupancyProviderInterface.php`
  - `backend/app/Modules/FloorPlan/Application/Services/NullSlotOccupancyProvider.php`
  - `backend/app/Modules/FloorPlan/Application/Services/FloorAvailabilityService.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Http/Controllers/FloorPlanController.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Http/Requests/FloorAvailabilityQueryRequest.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Providers/FloorPlanModuleServiceProvider.php`
  - `backend/app/Modules/FloorPlan/Infrastructure/Routes/floor_plan.php`
  - `backend/tests/Feature/FloorPlan/FloorPlanAvailabilityTest.php`
- **Modify**:
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `GET /api/v1/floor-plan/availability` *(Public, `throttle:120,1` — mendukung polling 10 detik per ADR-0004)*
  - Query: `branch_id?`, `date` (`YYYY-MM-DD`, required), `start_time` (`HH:MM`, required, kelipatan 30 menit), `area?` (`indoor|outdoor|vip`), `party_size?` (`1..20`).
  - Response `data` cocok persis `FloorAvailabilityResponseSchema`: `date`, `time_slot`, `areas[]`, `tables[]`, `available_slots[]`.
- **Strict Eloquent**: Eager-load `area` pada `DiningTable` agar tidak pernah memicu `preventLazyLoading()`.

## Spesifikasi Teknis Detail

1. Buat migration tunggal terurut untuk `dining_areas`, `dining_tables`, dan `table_holds` dengan composite index yang dioptimalkan untuk query ketersediaan per tanggal.
2. Buat `ActiveSlotOccupancyProviderInterface` (`getOccupiedTablesForDate(string $branchId, string $date): array`) yang mengembalikan peta slot reservasi (`table_id`, `start_time`, `end_time`, `status`) sehingga `FloorAvailabilityService` tidak mengakses model `Reservation` secara langsung (ADR-0001).
3. Implementasikan `FloorAvailabilityService` yang menghasilkan `available_slots[]` (interval 30 menit, durasi 2 jam), `areas[]` summary, dan `tables[]` dengan status real-time + `held_until` ISO-8601.
4. Pastikan hold yang sudah melewati `expires_at <= now()` diabaikan secara instan pada kalkulasi availability meskipun scheduler belum berjalan pada detik tersebut.
5. Tulis feature test mencakup filter `branch_id`, `area`, `party_size`, deteksi overlap 2 jam (mis. hold `19:00–21:00` memblokir query `18:00`, `18:30`, `19:00`, `19:30`, `20:00`, `20:30` tetapi tidak memblokir `17:00` atau `21:00`), dan hold expired dianggap `available`.

## Acceptance Criteria

- [ ] `GET /api/v1/floor-plan/availability` mengembalikan `date`, `time_slot`, `areas[]`, `tables[]` (beserta `pos_x`, `pos_y`, `shape`, `status`), dan `available_slots[]` sesuai `FloorAvailabilityResponseSchema`.
- [ ] Logika overlap jendela 2 jam akurat untuk semua boundary 30 menit.
- [ ] Hold yang lewat `expires_at` langsung terlihat `available` dan tidak ada query N+1 / lazy-loading error.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="FloorPlanAvailabilityTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh feature test availability & overlap hijau, PHPStan Level 8 0 error, Pint 0 diff.
