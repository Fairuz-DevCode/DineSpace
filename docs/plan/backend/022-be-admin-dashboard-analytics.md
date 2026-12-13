# 022 — [BE-5.5] Modul `Analytics` Admin Dashboard (`GET /api/v1/admin/analytics/dashboard`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-5.5` |
| **Fase** | Fase 5 — Modul Payment Midtrans, Profile, Media S3 & Analytics Admin |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`017-be-admin-bookings-status-qr-checkin.md`](./017-be-admin-bookings-status-qr-checkin.md) (`BE-4.4`), [`019-be-payment-midtrans-webhook-idempotency.md`](./019-be-payment-midtrans-webhook-idempotency.md) (`BE-5.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (filter per `branch_id`), **`DG-4` [Locked]** (`A1` Dashboard Analytics), `Frontend` (`FE-1.3` `analytics.schema.ts`, `FE-6.2` `A1`) |
| **Referensi** | `backend/app/Modules/Reservation/`, `backend/app/Modules/FloorPlan/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#h-profileschemats--analyticsschemats-locked--partial-profile--named-analytics-schemas) |
| **Pasangan Result** | `docs/result/backend/022-be-admin-dashboard-analytics.md` |

---

## Tujuan & Konteks Singkat

Membangun modul domain **`Analytics`** yang menyediakan endpoint `GET /api/v1/admin/analytics/dashboard` untuk layar Admin Dashboard (`A1`): agregasi revenue & growth%, pemecahan Pre-order vs Deposit, Occupancy%, grafik Daily Revenue (`Mon–Sun` dengan highlight `is_peak`), ringkasan Today's Bookings (`total`, `delta_vs_yesterday`, `seated`, `upcoming`, `no_show`, `no_show_rate_percent`), dan Top Pre-ordered Dishes per cabang.

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/Analytics/` + registrasi `AnalyticsModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
- Endpoint `GET /api/v1/admin/analytics/dashboard` (`auth:sanctum` + `staff.only`, `throttle:60,1`):
  - Query `AdminDashboardQueryRequest`:
    - `branch_id`: optional string exists `branches.id` (default `user->assigned_branch_id ?? config('booking.default_branch_id', 'senopati')`).
    - `month`: required string `YYYY-MM` (mis. `2026-12`).
    - `week_of_month`: optional integer `1..5` (default `3`, merepresentasikan blok 7 hari `Mon–Sun` di bulan tersebut).
- Service `AdminDashboardAnalyticsService` dengan query agregasi efisien (kompatibel penuh MariaDB 11.4 & SQLite test — hindari fungsi SQL proprietary yang gagal di SQLite test, atau gunakan query portable):
  1. **`revenue`**:
     - `total`: sum `total_amount` reservasi berstatus `payment_status = 'paid'` (tidak `cancelled`/`expired`/`refunded`) pada bulan terpilih.
     - `growth_percent`: perbandingan `%` terhadap bulan sebelumnya (aman pembagian nol: bila prev = 0 dan current > 0 → `100.0`; bila keduanya 0 → `0.0`, dibulatkan 1 desimal).
     - `preorder_total`: sum `total_amount` untuk `booking_type = 'preorder_menu'`.
     - `deposit_total`: sum `total_amount` untuk `booking_type = 'table_deposit'`.
     - `occupancy_percent`: persentase keterisian kursi/reservasi terhadap total kapasitas meja aktif cabang pada periode terpilih (dibatasi `0..100`, 1 desimal).
  2. **`daily_revenue[]`**: 7 titik (`Mon` s.d. `Sun`) pada rentang minggu `week_of_month` di bulan `month`, memuat `day_label`, `date` (`YYYY-MM-DD`), `amount` (int IDR), dan `is_peak` (`true` untuk hari dengan `amount` tertinggi bila `> 0`).
  3. **`today_bookings`**: agregasi tanggal hari ini (`today()`): `total` (non-expired/non-pending), `delta_vs_yesterday` (`today_total - yesterday_total`), `seated`, `upcoming`, `no_show`, `no_show_rate_percent` (`round(no_show / total * 100, 1)`, aman nol).
  4. **`top_preordered[]`**: Top 5 menu paling banyak dipesan dari `reservation_items` pada reservasi `paid` bulan terpilih (`rank` `1..5`, `menu_item_id`, `name`, `order_count` sum qty, `revenue` sum subtotal).
- Feature tests untuk kalkulasi revenue, growth% zero-division safety, daily revenue `is_peak`, today bookings delta, top pre-ordered ranking, isolasi cabang, dan penolakan `403` bagi customer.

### Out of Scope / Non-Scope
- Ekspor CSV/PDF laporan keuangan (di luar cakupan `A1` v1).

## Target File

- **Create**:
  - `backend/app/Modules/Analytics/Application/Services/AdminDashboardAnalyticsService.php`
  - `backend/app/Modules/Analytics/Application/DTO/AdminDashboardDTO.php`
  - `backend/app/Modules/Analytics/Infrastructure/Http/Controllers/AdminAnalyticsController.php`
  - `backend/app/Modules/Analytics/Infrastructure/Http/Requests/AdminDashboardQueryRequest.php`
  - `backend/app/Modules/Analytics/Infrastructure/Providers/AnalyticsModuleServiceProvider.php`
  - `backend/app/Modules/Analytics/Infrastructure/Routes/analytics.php`
  - `backend/tests/Feature/Analytics/AdminDashboardAnalyticsTest.php`
- **Modify**:
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`

## Kontrak Data, API & Keamanan

- **Endpoint API (`auth:sanctum`, `staff.only`)**:
  - `GET /api/v1/admin/analytics/dashboard?branch_id=senopati&month=2026-12&week_of_month=3`
  - Response `200 OK` persis mengikuti `AdminDashboardResponseSchema`: `branch_name`, `as_of_date`, `revenue`, `daily_revenue[]`, `today_bookings`, `top_preordered[]`.
- **Keamanan**: Hanya role `admin|staff|host` yang boleh mengakses data analitik; seluruh angka nominal Rupiah dikembalikan sebagai `int`.

## Spesifikasi Teknis Detail

1. Hitung rentang 7 hari `Mon–Sun` untuk `(month, week_of_month)` secara deterministik via Carbon (mulai Senin minggu ke-N bulan tersebut, fallback aman ke minggu terakhir bila `week_of_month = 5` melewati akhir bulan).
2. Pastikan seluruh agregasi memakai query SQL terindeks (`branch_id`, `date`, `status`, `payment_status`) dan tidak memuat seluruh record Eloquent ke memori.
3. Uji kasus kosong (cabang baru tanpa reservasi sama sekali) harus mengembalikan `200 OK` dengan nilai `0` bersih tanpa exception pembagian nol.

## Acceptance Criteria

- [ ] `GET /api/v1/admin/analytics/dashboard` mengembalikan payload 100% sesuai `AdminDashboardResponseSchema` baik saat ada data maupun saat data kosong.
- [ ] Perhitungan `preorder_total + deposit_total === total`, `is_peak` akurat menandai puncak harian, dan `top_preordered` terurut `rank 1..5`.
- [ ] Customer ditolak `403 FORBIDDEN`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="AdminDashboardAnalyticsTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test analitik dashboard & edge-case zero data hijau; PHPStan Level 8 0 error; Pint 0 diff.
