# 033 — [FE-6.6] Menu & Stock Manager (`A13–A15`, `A14b`, `AS7–AS8`) & Voucher Control (`A17–A18`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-6.6` |
| **Fase** | Fase 6 — Portal Admin / Staff (`A0–A18`, `AE1–AE5`, `AS1–AS8`) |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`027-fe-customer-profile-dietary-policy.md`](./027-fe-customer-profile-dietary-policy.md) (`FE-5.5` — reuse `useMediaUpload`), [`028-fe-admin-staff-login-profile.md`](./028-fe-admin-staff-login-profile.md) (`FE-6.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`/admin/menu/*`, `/admin/vouchers/*`, `/media/presign` — mock paralel dgn BE), **`DG-1` [Locked by Owner]** & **Per Cabang [Locked]** (`branch_id` pada menu & stock toggle), **`DG-4` [Locked by Owner]** (Admin v1 `.figcraft` `A0–A18`), **`DG-5` [Locked by Owner]** (slug `'snack'` & label UI `Snack` seragam di Client & Admin) |
| **Referensi** | `.figcraft` `A13`, `A14`, `A14b`, `A15`, `A17`, `A18`, `AS7`, `AS8`, `MenuItemEditor`, `MenuStockToggleRow`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/033-fe-admin-menu-stock-vouchers-manager.md` |

---

## Tujuan & Konteks Singkat

Menyelesaikan dua modul manajemen operasional terakhir di Portal Admin: **Menu & Stock Manager** (`/admin/menu/*`, `A13–A15`, `A14b`, `AS7–AS8`) dan **Voucher Control** (`/admin/vouchers/*`, `A17–A18`), lengkap dengan optimistic toggle switch (`Available`/`Sold Out` & voucher `is_active`), form 2-kolom tervalidasi Zod, dan unggah foto 1:1 via `useMediaUpload()`.

## Scope & Non-Scope

### In Scope
- Menu Manager: `admin-menu.api.ts`, `use-admin-menu.ts`, `MenuItemForm`, `AdminMenuListPage`, `AdminMenuCreatePage`, `AdminMenuEditPage`, `AdminMenuSkeleton` (`AS7`/`AS8`).
- Voucher Manager: `admin-vouchers.api.ts`, `use-admin-vouchers.ts`, `VoucherForm`, `AdminVouchersListPage`, `AdminVoucherFormPage`.
- Optimistic updates + rollback otomatis pada toggle stock dan toggle voucher active, serta invalidasi query list admin & catalog client.
- Component tests `admin-menu-manager.test.tsx` & `admin-vouchers.test.tsx`.

### Out of Scope / Non-Scope
- Audit menyeluruh seluruh skeleton/error states lintas portal (dikerjakan pada [`FE-7.1`](./034-fe-audit-parity-skeleton-errors.md)).

## Target File

- **Create**:
  - `frontend/src/features/admin/menu-manager/api/admin-menu.api.ts`
  - `frontend/src/features/admin/menu-manager/hooks/use-admin-menu.ts`
  - `frontend/src/features/admin/menu-manager/components/menu-item-form.tsx`
  - `frontend/src/features/admin/menu-manager/pages/admin-menu-list-page.tsx`
  - `frontend/src/features/admin/menu-manager/pages/admin-menu-create-page.tsx`
  - `frontend/src/features/admin/menu-manager/pages/admin-menu-edit-page.tsx`
  - `frontend/src/features/admin/menu-manager/components/admin-menu-skeleton.tsx`
  - `frontend/src/features/admin/vouchers/api/admin-vouchers.api.ts`
  - `frontend/src/features/admin/vouchers/hooks/use-admin-vouchers.ts`
  - `frontend/src/features/admin/vouchers/components/voucher-form.tsx`
  - `frontend/src/features/admin/vouchers/pages/admin-vouchers-list-page.tsx`
  - `frontend/src/features/admin/vouchers/pages/admin-voucher-form-page.tsx`
  - `frontend/src/features/admin/menu-manager/__tests__/admin-menu-manager.test.tsx`
  - `frontend/src/features/admin/vouchers/__tests__/admin-vouchers.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/admin/menu`, `POST /api/v1/admin/menu`, `PUT /api/v1/admin/menu/{id}`, `PATCH /api/v1/admin/menu/{id}/stock` *(payload `{ branch_id, is_available }`)*, `GET /api/v1/admin/vouchers`, `POST /api/v1/admin/vouchers`, `PUT /api/v1/admin/vouchers/{id}`, `PATCH /api/v1/admin/vouchers/{id}/toggle` *(payload `{ is_active: boolean }`)*, `POST /api/v1/media/presign`.
- **Skema DTO Terkait**: `MenuCategoryEnum` (`'snack'`), `UpsertMenuItemRequestSchema` (dengan `branch_id`), `ToggleMenuStockRequestSchema` (dengan `branch_id`), `UpsertVoucherRequestSchema`, `ToggleVoucherActiveRequestSchema` (`{ is_active: boolean }`), `VoucherSchema`, `MediaUploadPresignRequestSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#c-branchschemats--menuschemats-locked--dg-1-dg-5-per-cabang) & [`voucher.schema.ts`](../references/frontend-dto-schemas.md#e-voucherschemats-locked--per-cabang).
- **Desain `.figcraft`**: `A13`, `A14`, `A14b`, `A15`, `A17`, `A18`, `AS7`, `AS8`, `MenuItemEditor` (2-col), `MenuStockToggleRow`.
- **Decision Gates**: **`DG-4` [Locked by Owner]** (cakupan Admin v1 `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1), **`DG-5` [Locked by Owner]** (gunakan slug **`'snack'`** & label UI **`Snack`** di Admin `A13` seragam dengan Client `M2`, menggantikan label lama `Sides`; di BE divalidasi PHP Backed Enum `MenuCategory`), & **Per Cabang [Locked]** (`branch_id` pada `MenuItem`, `UpsertMenuItemRequest`, dan `ToggleMenuStockRequest`).

## Spesifikasi Teknis Detail

1. `AdminMenuListPage` (`A13`, `AS7`): search + filter kategori (`All`, `Wagyu`, `Seafood`, `Dessert`, `Drinks`, **`Snack`** — `DG-5` Locked) per `branch_id` aktif + `MenuStockToggleRow` dengan `Switch` (`Available` ↔ `Sold Out`) memakai **optimistic update** (`PATCH /api/v1/admin/menu/{id}/stock` dengan `{ branch_id, is_available }`) + tombol `+ Add Menu`.
2. `MenuItemForm` (`A14/A15`, `A14b`, `AS8`): layout 2-kolom di Tablet/Desktop (foto 1:1 `FileDropzone` kiri + field kanan: Cabang/`branch_id`, Nama, Kategori `MenuCategoryEnum`, Harga IDR, Prep Time, Kalori, Deskripsi, Alergen tags, Switch Halal/Vegetarian/Available), tervalidasi `UpsertMenuItemRequestSchema` (`POST /api/v1/admin/menu` / `PUT /api/v1/admin/menu/{id}`).
3. `AdminVouchersListPage` (`A17`): daftar voucher dengan toggle `is_active` (`PATCH /api/v1/admin/vouchers/{id}/toggle` dengan `{ is_active: boolean }`, optimistic update), info kuota terpakai (`used_count / usage_quota`), dan tombol `+ Create Voucher`.
4. `VoucherForm` (`A18`): layout 2-kolom dengan field Code (auto uppercase), Title, Description, Discount Type (`%` / `Rp`), Discount Value, Applies To, Target Guest, Min Spend, Max Discount (opsional untuk `%`), Valid Until (`CalendarPicker` atau "No Expiry"), Usage Quota, Switch Active — tervalidasi `UpsertVoucherRequestSchema` (`POST /api/v1/admin/vouchers` / `PUT /api/v1/admin/vouchers/{id}`).

## Acceptance Criteria

- [ ] Toggle stock dan toggle voucher active melakukan rollback otomatis bila request gagal.
- [ ] Form Menu & Voucher menolak input invalid sebelum hit API dan meng-invalidate query list + catalog Client.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/admin/menu-manager/__tests__/admin-menu-manager.test.tsx src/features/admin/vouchers/__tests__/admin-vouchers.test.tsx && npm run verify
```

- **Gate Lulus Fase 6**: Seluruh 19 layar Admin (`A0–A18`), 5 error states (`AE1–AE5`), dan 8 skeleton (`AS1–AS8`) berfungsi penuh dengan optimistic updates & isolasi sesi.
