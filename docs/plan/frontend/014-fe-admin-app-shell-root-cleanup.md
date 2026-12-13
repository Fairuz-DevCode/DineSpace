# 014 — [FE-2.5] Admin App Shell & Pembersihan Boilerplate `__root.tsx`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-2.5` |
| **Fase** | Fase 2 — Design System: Shared Atoms, Molecules & App Shells (`02–04`) |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`013-fe-client-app-shell-containers.md`](./013-fe-client-app-shell-containers.md) (`FE-2.4`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-4` [Locked by Owner]** (Cakupan navigasi Admin v1 mengikuti `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1) |
| **Referensi** | `.figcraft` Admin `DesktopLeftSidebar` (`Staff Portal · Senopati`), Admin `FloatingBottomNav` (5 tabs), `frontend/src/routes/__root.tsx`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/014-fe-admin-app-shell-root-cleanup.md` |

---

## Tujuan & Konteks Singkat

Membangun kerangka navigasi **Admin / Staff Portal** (`AdminShell` & `AdminSidebar`) yang sepenuhnya terisolasi dari Client Portal, sekaligus membersihkan boilerplate starter di `frontend/src/routes/__root.tsx` serta menghapus route template lama (`about.tsx`, `features.tsx`).

## Scope & Non-Scope

### In Scope
- Pembuatan `frontend/src/components/layout/admin-shell.tsx` dan `admin-sidebar.tsx` (5-tab Floating Bottom Nav mobile/tablet + Persistent Left Sidebar `240px` desktop).
- Pembersihan `frontend/src/routes/__root.tsx` (hapus navbar "React Template", pasang `<Outlet />`, global `<NotFoundComponent />`, global error boundary `E7`/`AE4`, devtools hanya di `DEV`).
- Penghapusan boilerplate `frontend/src/routes/about.tsx` dan `frontend/src/routes/features.tsx`.

### Out of Scope / Non-Scope
- Pembuatan pathless layout `_admin.tsx` dan route guard `beforeLoad` (dikerjakan pada [`FE-3.3`](./017-fe-routing-admin-portal-guards.md)).
- Fitur Admin Post-v1 di luar `.figcraft` (Waitlist, Shift CRUD, Table Coordinate CRUD — dikunci Out of Scope v1 sesuai `DG-4` [Locked by Owner]).

## Target File

- **Create**:
  - `frontend/src/components/layout/admin-shell.tsx`
  - `frontend/src/components/layout/admin-sidebar.tsx`
- **Modify**:
  - `frontend/src/routes/__root.tsx`
- **Delete**:
  - `frontend/src/routes/about.tsx`
  - `frontend/src/routes/features.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada.
- **Desain `.figcraft`**: Admin `DesktopLeftSidebar` (`Staff Portal · Senopati`), Admin `FloatingBottomNav` (5 tab: `Dashboard`, `Bookings`, `QR Scan` tengah dengan penekanan visual, `Menu`, `Profile`), Global Error Boundary `E7`/`AE4`.
- **Decision Gates**: **`DG-4` [Locked by Owner]** (menu sidebar v1 mencakup `Dashboard`, `Bookings`, `Walk-In`, `QR Check-In`, `Menu & Stock`, `Vouchers`, `Profile`, dan tombol Logout; Waitlist, Shift CRUD, & Table Coordinate CRUD dipindahkan ke Post-v1).

## Spesifikasi Teknis Detail

1. `admin-shell.tsx`:
   - Mobile/Tablet: 5-tab Floating Bottom Nav (`Dashboard`, `Bookings`, `QR Scan`, `Menu`, `Profile`) dengan penekanan visual pada tombol tengah `QR Scan`.
   - Desktop (`lg+`): Persistent Left Sidebar `240px` berisi header `Staff Portal` + nama cabang aktif (`Senopati`), menu navigasi (`Dashboard`, `Bookings`, `Walk-In`, `QR Check-In`, `Menu & Stock`, `Vouchers`, `Profile`), serta tombol Logout di footer sidebar.
2. Bersihkan `src/routes/__root.tsx`: hapus navbar boilerplate "React Template", pasang `<Outlet />`, global `<NotFoundComponent />`, global error boundary (`E7`/`AE4`), dan TanStack Router Devtools hanya di `import.meta.env.DEV`.

## Acceptance Criteria

- [ ] Navigasi Admin terisolasi total dari Client.
- [ ] Boilerplate `about.tsx` & `features.tsx` dihapus tanpa error route tree generation.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run verify
```

- **Gate Lulus Fase 2**: Seluruh primitif UI, feedback molecules, dan Client/Admin Shells teruji di Light & Dark Mode, mendukung aksesibilitas keyboard/ARIA, dan lulus `npm run verify`.
