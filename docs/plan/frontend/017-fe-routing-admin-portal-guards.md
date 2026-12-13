# 017 — [FE-3.3] Pathless Layout `_admin.tsx` + Auth Guard & Route Admin Portal (`/admin/*`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-3.3` |
| **Fase** | Fase 3 — Arsitektur Routing TanStack Router & Auth Guards |
| **Owner Bot** | `Frontend` *(Koordinasi prefix URL dengan `Deploy`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`014-fe-admin-app-shell-root-cleanup.md`](./014-fe-admin-app-shell-root-cleanup.md) (`FE-2.5`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-4` [Locked by Owner]** (Cakupan Admin v1 sesuai `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1), `Deploy` (prefix `/api/*`) |
| **Referensi** | `.figcraft` `A0–A18`, `AE5`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/017-fe-routing-admin-portal-guards.md` |

---

## Tujuan & Konteks Singkat

Membangun struktur routing **Admin / Staff Portal** (`/admin/*`) yang dilindungi guard `beforeLoad` pada pathless layout `_admin.tsx` agar hanya pengguna ber-sesi staf (`admin|staff|host`) yang dapat mengaksesnya, dengan `/admin/login` ditempatkan di luar guard dan mendukung penanganan `?reason=expired` (`AE5`).

## Scope & Non-Scope

### In Scope
- Pembuatan `/admin/login` (`frontend/src/routes/admin/login.tsx`) di luar `_admin.tsx` dengan validasi search param `redirect?` dan `reason?`.
- Pembuatan pathless layout `frontend/src/routes/_admin.tsx` dengan `beforeLoad` auth guard mengecek `useAuthStore.getState().adminSession` serta admin error boundary (`AE4`).
- Pembuatan seluruh thin route wrappers Admin (`/admin`, `/admin/bookings`, `/admin/bookings/$bookingCode`, `/admin/walk-in`, `/admin/check-in`, `/admin/menu/*`, `/admin/vouchers/*`, `/admin/profile`).
- Unit/integration test untuk route guard `_admin.tsx`.

### Out of Scope / Non-Scope
- Implementasi halaman-halaman Admin lengkap di `src/features/admin/*` (dikerjakan pada Fase 6).
- Route Waitlist, Shift CRUD, & Table Coordinate CRUD di luar `.figcraft` (dikunci sebagai Post-v1 sesuai `DG-4` [Locked by Owner]).

## Target File

- **Create**:
  - `frontend/src/routes/admin/login.tsx` (`/admin/login` — di luar `_admin` agar bebas guard)
  - `frontend/src/routes/_admin.tsx` (guard `beforeLoad` mengecek `useAuthStore.getState().adminSession`)
  - `frontend/src/routes/_admin/admin/index.tsx` (`/admin`)
  - `frontend/src/routes/_admin/admin/bookings/index.tsx` (`/admin/bookings`, search params: `status?`, `q?`)
  - `frontend/src/routes/_admin/admin/bookings/$bookingCode.tsx` (`/admin/bookings/$bookingCode`)
  - `frontend/src/routes/_admin/admin/walk-in/index.tsx` (`/admin/walk-in`, search params: `step?`)
  - `frontend/src/routes/_admin/admin/check-in.tsx` (`/admin/check-in`)
  - `frontend/src/routes/_admin/admin/menu/index.tsx`
  - `frontend/src/routes/_admin/admin/menu/new.tsx`
  - `frontend/src/routes/_admin/admin/menu/$dishId.edit.tsx`
  - `frontend/src/routes/_admin/admin/vouchers/index.tsx`
  - `frontend/src/routes/_admin/admin/vouchers/new.tsx`
  - `frontend/src/routes/_admin/admin/vouchers/$voucherId.edit.tsx`
  - `frontend/src/routes/_admin/admin/profile.tsx`
  - `frontend/src/routes/__tests__/admin-guard.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada (lapisan routing & guard).
- **Store Terkait**: `useAuthStore.getState().adminSession` (terisolasi dari `clientSession`).
- **Desain `.figcraft`**: `A0–A18`, `AE4` (Admin Error Boundary), `AE5` (Session Expired banner via `?reason=expired`).
- **Decision Gates**: **`DG-4` [Locked by Owner]** (route Admin v1 mengikuti `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1).

## Spesifikasi Teknis Detail

1. `beforeLoad` di `_admin.tsx`: jika tidak ada `adminSession` atau role bukan `admin|staff|host`, throw `redirect({ to: '/admin/login', search: { redirect: location.href } })`.
2. Jika sudah login staf dan mengakses `/admin/login`, otomatis redirect ke `/admin`.

## Acceptance Criteria

- [ ] Pengguna tidak terautentikasi atau pengguna yang hanya login sebagai `customer` tidak dapat masuk ke route `/admin/*`.
- [ ] Query param `reason=expired` di `/admin/login` menampilkan banner `AE5` (Session Expired).

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/routes/__tests__/admin-guard.test.tsx && npm run verify
```

- **Gate Lulus Fase 3**: `routeTree.gen.ts` ter-generate bersih, seluruh URL Client & Admin dapat diakses, dan akses `/admin/*` tanpa sesi staf otomatis diarahkan ke `/admin/login`.
