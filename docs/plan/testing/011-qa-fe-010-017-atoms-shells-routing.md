# 011 — [TEST-011] QA Frontend Atoms, Molecules, App Shells & Routing Guards (`FE-010`–`FE-017`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-011` (`011-qa-fe-010-017-atoms-shells-routing`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`010-fe-atoms-actions-form-controls.md`](../frontend/010-fe-atoms-actions-form-controls.md), [`011-fe-atoms-display-overlays-upload.md`](../frontend/011-fe-atoms-display-overlays-upload.md), [`012-fe-shared-feedback-commerce-molecules.md`](../frontend/012-fe-shared-feedback-commerce-molecules.md), [`013-fe-client-app-shell-containers.md`](../frontend/013-fe-client-app-shell-containers.md), [`014-fe-admin-app-shell-root-cleanup.md`](../frontend/014-fe-admin-app-shell-root-cleanup.md), [`015-fe-routing-client-portal.md`](../frontend/015-fe-routing-client-portal.md), [`016-fe-routing-customer-auth.md`](../frontend/016-fe-routing-customer-auth.md), [`017-fe-routing-admin-portal-guards.md`](../frontend/017-fe-routing-admin-portal-guards.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`DG-3`, `DG-4`, Isolasi Portal `_client` vs `_admin`) |
| **Target Result** | `docs/result/testing/011-qa-fe-010-017-atoms-shells-routing.md` |

---

## Tujuan & Referensi

Memverifikasi seluruh Design System (`02 - Atoms`, `03 - Molecules`, `04 - Organisms`), App Shells (Client & Admin), serta struktur routing TanStack Router (`_client.tsx`, `/auth/*`, `_admin.tsx` + auth guard) pada [`FE-010`](../frontend/010-fe-atoms-actions-form-controls.md) s.d. [`FE-017`](../frontend/017-fe-routing-admin-portal-guards.md).

## Prasyarat / Environment

- Implementasi `FE-010`–`FE-017` selesai dan route tree TanStack Router ter-generate bersih.
- Vitest + Testing Library + `npm run verify` siap dijalankan.

## Skenario Uji

### 1. Happy Path
- **Atoms & Molecules (`FE-010`–`FE-012`)**: Komponen tombol, form controls, badge status, modal/drawer overlays (pola Base UI `useRender`/`mergeProps`), upload dropzone, dan commerce/feedback molecules merender sesuai design tokens Light & Warm Espresso Dark.
- **App Shells (`FE-013`–`FE-014`)**: Client App Shell (bottom nav mobile, sidebar/header tablet & desktop) dan Admin App Shell terisolasi tanpa sisa boilerplate di `__root.tsx`.
- **Routing (`FE-015`–`FE-017`)**: Seluruh route Client (`/` s.d. `/profile/*`), Customer Auth (`/auth/{login,register,reset-password,verify-otp,new-password}`), dan Admin (`/admin/*`) dapat dinavigasi tanpa bentrok dengan prefix `/api/*`.

### 2. Edge & Error Path
- Route tidak dikenal merender halaman 404 yang rapi.
- Error boundary di `__root.tsx` (`E7`) dan `_admin.tsx` (`AE4`) menangkap runtime error tanpa white-screen crash.
- Upload atom menolak ukuran/tipe file tidak valid dan menampilkan feedback error yang jelas.

### 3. Security, Portal Isolation & A11y
- **Admin Route Guard (`FE-017`)**: Akses ke `/admin`, `/admin/bookings`, `/admin/menu`, dll. oleh guest atau user ber-role `customer` **wajib diarahkan ke `/admin/login`** (tidak pernah merender konten Admin).
- **A11y**: Fokus keyboard (`Tab`/`Escape`), `aria-label` pada icon-only button, dan focus trap pada modal/drawer berfungsi baik.

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] Seluruh Atoms, Molecules, dan Client/Admin App Shells (`FE-010`–`FE-014`) mematuhi pola Base UI dan design tokens Light/Dark.
- [ ] Seluruh route Client, Auth, dan Admin (`FE-015`–`FE-017`) terdaftar bersih tanpa konflik `/api/*`.
- [ ] Auth guard `_admin.tsx` terbukti memblokir guest & customer dari seluruh halaman Admin Portal.
- [ ] `cd frontend && npm run verify` lulus 100%.
