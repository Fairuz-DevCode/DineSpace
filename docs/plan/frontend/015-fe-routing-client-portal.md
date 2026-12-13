# 015 — [FE-3.1] Pathless Layout `_client.tsx` & Thin Route Wrappers Client Portal

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-3.1` |
| **Fase** | Fase 3 — Arsitektur Routing TanStack Router & Auth Guards |
| **Owner Bot** | `Frontend` *(Koordinasi prefix URL dengan `Deploy`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`013-fe-client-app-shell-containers.md`](./013-fe-client-app-shell-containers.md) (`FE-2.4`), [`014-fe-admin-app-shell-root-cleanup.md`](./014-fe-admin-app-shell-root-cleanup.md) (`FE-2.5`) |
| **Dependensi Lintas Bot & Decision Gates** | `Deploy` (pastikan URL tidak bentrok dengan `/api/*` di Vite proxy / reverse proxy) |
| **Referensi** | `.figcraft` `M0–M18f`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/015-fe-routing-client-portal.md` |

---

## Tujuan & Konteks Singkat

Membentuk seluruh peta URL **Client Portal** berbasis file-based routing `@tanstack/react-router` di bawah pathless layout `_client.tsx` (membungkus `ClientShell`), lengkap dengan validasi Zod untuk search params serta slot `pendingComponent` dan `errorComponent`, menggantikan file placeholder `src/routes/index.tsx`.

## Scope & Non-Scope

### In Scope
- Pembuatan pathless layout `frontend/src/routes/_client.tsx`.
- Pembuatan seluruh thin route wrappers Client Portal (`/`, `/menu`, `/menu/$dishId`, `/cart`, `/cart/vouchers`, `/cart/notes`, `/book/floor-map`, `/book/deposit`, `/payment/$reservationId`, `/bookings`, `/bookings/$bookingCode`, `/bookings/$bookingCode/cancel`, `/bookings/$bookingCode/reschedule`, `/profile/*`).
- Validasi `validateSearch` menggunakan Zod pada `/menu`, `/book/floor-map`, dan `/bookings`.
- Penghapusan `frontend/src/routes/index.tsx` agar tidak bentrok dengan `_client/index.tsx`.

### Out of Scope / Non-Scope
- Implementasi business logic dan komponen halaman lengkap di `src/features/*` (dikerjakan pada Fase 4 dan Fase 5).
- Standalone Auth routes `/auth/*` (dikerjakan pada [`FE-3.2`](./016-fe-routing-customer-auth.md)) dan Admin routes (dikerjakan pada [`FE-3.3`](./017-fe-routing-admin-portal-guards.md)).

## Target File

- **Create**:
  - `frontend/src/routes/_client.tsx`
  - `frontend/src/routes/_client/index.tsx` (`/`)
  - `frontend/src/routes/_client/menu/index.tsx` (`/menu`, search params: `q?`, `category?`)
  - `frontend/src/routes/_client/menu/$dishId.tsx` (`/menu/$dishId`)
  - `frontend/src/routes/_client/cart/index.tsx` (`/cart`)
  - `frontend/src/routes/_client/cart/vouchers.tsx` (`/cart/vouchers`)
  - `frontend/src/routes/_client/cart/notes.tsx` (`/cart/notes`)
  - `frontend/src/routes/_client/book/floor-map.tsx` (`/book/floor-map`, search params: `area?`, `date?`, `slot?`)
  - `frontend/src/routes/_client/book/deposit.tsx` (`/book/deposit`)
  - `frontend/src/routes/_client/payment/$reservationId.tsx` (`/payment/$reservationId`)
  - `frontend/src/routes/_client/bookings/index.tsx` (`/bookings`, search params: `tab?`)
  - `frontend/src/routes/_client/bookings/$bookingCode/index.tsx` (`/bookings/$bookingCode`)
  - `frontend/src/routes/_client/bookings/$bookingCode/cancel.tsx` (`/bookings/$bookingCode/cancel`)
  - `frontend/src/routes/_client/bookings/$bookingCode/reschedule.tsx` (`/bookings/$bookingCode/reschedule`)
  - `frontend/src/routes/_client/profile/index.tsx`
  - `frontend/src/routes/_client/profile/edit.tsx`
  - `frontend/src/routes/_client/profile/vouchers.tsx`
  - `frontend/src/routes/_client/profile/dietary.tsx`
  - `frontend/src/routes/_client/profile/help.tsx`
  - `frontend/src/routes/_client/profile/policy.tsx`
- **Delete** *(ganti dengan `_client/index.tsx`)*:
  - `frontend/src/routes/index.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada (lapisan routing).
- **Skema Validasi Search Params**: `MenuCategoryEnum`, `DiningAreaEnum`, dan status tab booking dari `frontend/src/schemas/`.
- **Desain `.figcraft`**: Seluruh layar Client `M0–M18f` terpetakan ke route sesuai [Matriks Traceability](../README.md#7-matriks-traceability-100-screen-figcraft--route--fasetask).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. Validasi `validateSearch` menggunakan Zod pada route yang memiliki query params (`/menu`, `/book/floor-map`, `/bookings`).
2. Setiap route file hanya berfungsi sebagai thin wrapper (memanggil page component di `src/features/*` + menetapkan `pendingComponent` skeleton & `errorComponent`).

## Acceptance Criteria

- [ ] Tidak ada duplikasi route `/` antara `index.tsx` dan `_client/index.tsx`.
- [ ] Semua search params tervalidasi aman dari input URL rusak.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run typecheck && npm run build
```

- **Gate Lulus**: `routeTree.gen.ts` ter-generate bersih tanpa error duplikasi route dan `npm run typecheck && npm run build` lulus.
