# 006 — [TEST-006] QA Backend FloorPlan Schema, Availability & 15m Pessimistic Hold (`BE-012`–`BE-013`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-006` (`006-qa-be-012-013-floor-plan-hold`) |
| **Domain** | `Testing` (QA Backend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan BE** | [`012-be-floor-plan-schema-availability.md`](../backend/012-be-floor-plan-schema-availability.md), [`013-be-floor-plan-pessimistic-hold-scheduler.md`](../backend/013-be-floor-plan-pessimistic-hold-scheduler.md) |
| **Referensi Plan FE Terkait** | [`021-fe-interactive-2d-floor-map-engine.md`](../frontend/021-fe-interactive-2d-floor-map-engine.md), [`022-fe-floor-map-booking-hold-deposit.md`](../frontend/022-fe-floor-map-booking-hold-deposit.md) |
| **Standar Acuan** | [`../backend/README.md`](../backend/README.md), [`../README.md`](../README.md) (`DG-1`, `DG-2`, `DG-4`, `ADR-0002/0004/0005`) |
| **Target Result** | `docs/result/testing/006-qa-be-012-013-floor-plan-hold.md` |

---

## Tujuan & Referensi

Memverifikasi modul `FloorPlan` pada [`BE-012`](../backend/012-be-floor-plan-schema-availability.md) dan [`BE-013`](../backend/013-be-floor-plan-pessimistic-hold-scheduler.md): skema area/meja multi-cabang dengan koordinat absolut SVG `viewBox="0 0 718 300"`, endpoint `GET /api/v1/floor-plan/availability`, mekanisme temporary table hold 15 menit menggunakan `lockForUpdate()` untuk mencegah double-booking, serta scheduler/job auto-release (`booking:release-expired-holds`).

## Prasyarat / Environment

- Implementasi `BE-012`–`BE-013` selesai beserta migrasi area, meja, dan tabel hold.
- Database test mendukung transaksi & row locking (atau simulasi concurrency test PHPUnit) serta scheduler/command Laravel dapat dijalankan.

## Skenario Uji

### 1. Happy Path
- `GET /api/v1/floor-plan/availability` dengan `branch_id`, `date`, `time_slot`, dan `party_size` mengembalikan daftar area dan meja dengan koordinat `pos_x` (`0..718`) & `pos_y` (`0..300`) serta status ketersediaan aktual (`available`, `held`, `booked`).
- `POST /api/v1/floor-plan/holds` berhasil mengunci meja yang tersedia selama tepat **15 menit** (`expires_at = now + 15m`) dan mengembalikan `hold_id` serta `expires_at`.
- Meja yang sedang di-hold muncul sebagai tidak tersedia bagi sesi/pengguna lain pada slot yang sama.
- Command/scheduler `booking:release-expired-holds` melepas hold yang sudah melewati `expires_at` sehingga meja kembali `available`.

### 2. Edge & Error Path
- Percobaan hold pada meja yang sudah dibooking atau sedang di-hold aktif oleh pihak lain ditolak dengan konflik (`409 CONFLICT` atau `422` sesuai kontrak) tanpa merusak hold eksisting.
- Uji concurrency / race condition: dua request paralel untuk meja dan slot yang sama hanya meloloskan tepat 1 hold (`lockForUpdate()`).
- Permintaan hold dengan `party_size` melebihi kapasitas meja atau tanggal di masa lalu ditolak (`422 VALIDATION_ERROR`).
- Endpoint mutasi koordinat meja (Post-v1 `DG-4`) tidak terekspos atau diblokir saat `featureEnabled('table_coordinate_crud') === false`.

### 3. Security & RBAC
- `GET /api/v1/floor-plan/availability` dan `POST /api/v1/floor-plan/holds` dapat diakses guest maupun customer terautentikasi dengan validasi ketat dan proteksi rate limit.
- Hold milik satu cabang tidak memengaruhi meja di cabang lain (`branch_id` isolation).

## Perintah Verifikasi

```bash
cd backend
php artisan test --filter="FloorPlan|Hold"
php artisan booking:release-expired-holds
./vendor/bin/pint --test
./vendor/bin/phpstan analyse --configuration=phpstan.neon
```

## Acceptance Criteria

- [ ] Koordinat seluruh meja berada dalam rentang absolut SVG `pos_x: 0..718` dan `pos_y: 0..300` serta mendukung multi-cabang (`DG-1`).
- [ ] `POST /api/v1/floor-plan/holds` menerapkan `lockForUpdate()` dan durasi hold tepat **15 menit** (`DG-2` / `ADR-0002`).
- [ ] Uji concurrency/konflik hold memastikan 0 double-hold untuk meja & slot waktu yang sama.
- [ ] Scheduler/command `booking:release-expired-holds` terbukti melepas hold kedaluwarsa secara idempotent.
- [ ] PHPUnit, Laravel Pint (`--test`), dan PHPStan Level 8 lulus 100%.
