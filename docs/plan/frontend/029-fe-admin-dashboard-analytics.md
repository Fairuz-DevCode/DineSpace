# 029 — [FE-6.2] Admin Dashboard Analytics (`A1`, `AS1`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-6.2` |
| **Fase** | Fase 6 — Portal Admin / Staff (`A0–A18`, `AE1–AE5`, `AS1–AS8`) |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`028-fe-admin-staff-login-profile.md`](./028-fe-admin-staff-login-profile.md) (`FE-6.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET /admin/analytics/dashboard` — mock dulu), **`DG-1` [Locked by Owner]** (`branch_id` default `'senopati'`), **`DG-4` [Locked by Owner]** (Admin v1 `.figcraft` `A0–A18`) |
| **Referensi** | `.figcraft` `A1`, `AS1`, `KPIOverviewGrid`, `AnalyticsChartCard`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/029-fe-admin-dashboard-analytics.md` |

---

## Tujuan & Konteks Singkat

Membangun halaman Dashboard Analytics staf (`/admin`) dengan kartu signature Espresso Revenue Hero (`#2C1E16`) + filter Month/Week, bar chart Daily Revenue Mon–Sun ringan tanpa library chart berat, ringkasan Today's Bookings KPI, ranking Top Pre-ordered dishes, dan skeleton parity `AS1`.

## Scope & Non-Scope

### In Scope
- API & query hook analitik (`analytics.api.ts`, `use-admin-dashboard.ts` dengan `placeholderData: keepPreviousData`).
- Komponen `RevenueHeroCard`, `DailyRevenueChart`, `TodayBookingsSummary`, `TopPreorderedList`, `AdminDashboardPage` (`A1`), dan `DashboardSkeleton` (`AS1`).
- Component test `admin-dashboard.test.tsx`.

### Out of Scope / Non-Scope
- Manajemen daftar booking & transisi status (`A2–A4` dikerjakan pada [`FE-6.3`](./030-fe-admin-bookings-optimistic-status.md)).

## Target File

- **Create**:
  - `frontend/src/features/admin/dashboard/api/analytics.api.ts`
  - `frontend/src/features/admin/dashboard/hooks/use-admin-dashboard.ts`
  - `frontend/src/features/admin/dashboard/components/revenue-hero-card.tsx`
  - `frontend/src/features/admin/dashboard/components/daily-revenue-chart.tsx`
  - `frontend/src/features/admin/dashboard/components/today-bookings-summary.tsx`
  - `frontend/src/features/admin/dashboard/components/top-preordered-list.tsx`
  - `frontend/src/features/admin/dashboard/pages/admin-dashboard-page.tsx`
  - `frontend/src/features/admin/dashboard/components/dashboard-skeleton.tsx`
  - `frontend/src/features/admin/dashboard/__tests__/admin-dashboard.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/admin/analytics/dashboard` (`?branch_id=&month=&week_of_month=`; definisi deterministik `week_of_month` `1..5`: `1` = tgl 1–7, `2` = tgl 8–14, `3` = tgl 15–21, `4` = tgl 22–28, `5` = tgl 29–31).
- **Skema DTO Terkait**: `AdminDashboardQuerySchema`, `AdminDashboardResponseSchema` beserta named nested schemas (`RevenueSummarySchema`, `DailyRevenuePointSchema`, `TodayBookingsSummarySchema`, `TopPreorderedItemSchema`) pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#h-profileschemats--analyticsschemats-locked--partial-profile--named-analytics-schemas).
- **Desain `.figcraft`**: `A1`, `AS1`, `KPIOverviewGrid`, `AnalyticsChartCard`, Espresso `#2C1E16` Revenue Hero.
- **Decision Gates**: **`DG-1` [Locked by Owner]** (`branch_id` default `'senopati'`), **`DG-4` [Locked by Owner]** (cakupan Admin v1 `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1).

## Spesifikasi Teknis Detail

1. `RevenueHeroCard`: kartu gelap signature Espresso `#2C1E16` (Light & Dark), dropdown filter **Month** & **Week**, angka Total Revenue (`formatCompactIDR`), badge growth `%`, breakdown Pre-order vs Deposit, dan Occupancy `%`.
2. `DailyRevenueChart`: bar chart Mon–Sun ringan berbasis SVG/CSS flex (tanpa library chart berat), highlight bar puncak (`is_peak`) dengan Warm Amber, tooltip nilai IDR saat hover/focus/tap.
3. `TodayBookingsSummary`: grid KPI (`Total` + delta vs kemarin, `Seated`, `Upcoming`, `No-Show` + rate `%`).
4. `TopPreorderedList`: ranking dish pre-order terlaris (rank, nama, order count, total revenue).
5. `DashboardSkeleton` (`AS1`): parity layout hero + 2-col desktop grid.

## Acceptance Criteria

- [ ] Mengubah filter Month/Week memicu refetch query `['admin', 'dashboard', month, week]` dengan transisi halus (`placeholderData: keepPreviousData`).
- [ ] Chart tetap terbaca jelas dan tidak overflow di `390px`, `768px`, dan `1440px`.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/admin/dashboard/__tests__/admin-dashboard.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `admin-dashboard.test.tsx` dan `npm run verify` lulus.
