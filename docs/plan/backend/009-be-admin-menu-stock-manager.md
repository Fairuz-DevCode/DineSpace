# 009 — [BE-2.3] Admin Menu CRUD & Instant Stock Toggle per Cabang (`A13–A15`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-2.3` |
| **Fase** | Fase 2 — Modul Master & Katalog Multi-Branch: Branch, Menu & Voucher |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`004-be-rbac-roles-portal-isolation-middleware.md`](./004-be-rbac-roles-portal-isolation-middleware.md) (`BE-0.4`), [`008-be-menu-domain-client-catalog.md`](./008-be-menu-domain-client-catalog.md) (`BE-2.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (branch-scoped menu & stock), **`DG-4` [Locked]** (`A13–A15`), **`DG-5` [Locked]** (`MenuCategory::SNACK`), `Frontend` (`FE-6.6` Admin Menu Manager) |
| **Referensi** | `backend/app/Modules/Menu/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#c-branchschemats--menuschemats-locked--dg-1-dg-5-per-cabang) |
| **Pasangan Result** | `docs/result/backend/009-be-admin-menu-stock-manager.md` |

---

## Tujuan & Konteks Singkat

Menyediakan endpoint operasional Admin Portal untuk manajemen item menu (`A13–A15`) dan instant toggle stok `Available ↔ Sold Out` per cabang (`PATCH /api/v1/admin/menu/{id}/stock`) dengan proteksi ketat middleware `auth:sanctum` + `staff.only`.

## Scope & Non-Scope

### In Scope
- 4 Endpoint Admin di modul `Menu` (`auth:sanctum` + `staff.only`):
  - `GET /api/v1/admin/menu`: list seluruh menu per cabang (filter `branch_id` default `user->assigned_branch_id ?? 'senopati'`, `search`, `category`, `is_available`).
  - `POST /api/v1/admin/menu`: create menu item baru dengan auto-generate slug unik per cabang.
  - `PUT /api/v1/admin/menu/{id}`: update detail item menu.
  - `PATCH /api/v1/admin/menu/{id}/stock`: toggle cepat `is_available` (boolean) untuk mendukung optimistic update UI `A13`.
- Form Requests tervalidasi ketat: `UpsertMenuItemRequest` (validasi `MenuCategory` enum, `price` integer `>= 1000`, `discount_price < price`, `prep_time_label`, `description` `5..500`, `allergens[]`, `branch_id` exists di `branches`) dan `ToggleMenuStockRequest` (`is_available` required boolean).
- Actions: `CreateMenuItemAction`, `UpdateMenuItemAction`, `ToggleMenuStockAction`.
- Feature tests mencakup happy path CRUD, instant stock toggle tercermin di `GET /api/v1/menu`, isolasi cabang, validasi `422`, dan penolakan `403` untuk role `customer`.

### Out of Scope / Non-Scope
- Hard delete item menu (riwayat `reservation_items` mengacu snapshot + FK menu; cukup `is_available = false` atau soft delete bila diperlukan).
- Presigned S3 upload foto hidangan (`A14b` — dikerjakan pada [`BE-5.4`](./021-be-media-presigned-s3-upload.md)).

## Target File

- **Create**:
  - `backend/app/Modules/Menu/Application/Actions/CreateMenuItemAction.php`
  - `backend/app/Modules/Menu/Application/Actions/UpdateMenuItemAction.php`
  - `backend/app/Modules/Menu/Application/Actions/ToggleMenuStockAction.php`
  - `backend/app/Modules/Menu/Infrastructure/Http/Controllers/AdminMenuController.php`
  - `backend/app/Modules/Menu/Infrastructure/Http/Requests/UpsertMenuItemRequest.php`
  - `backend/app/Modules/Menu/Infrastructure/Http/Requests/ToggleMenuStockRequest.php`
  - `backend/tests/Feature/Menu/AdminMenuManagerTest.php`
- **Modify**:
  - `backend/app/Modules/Menu/Infrastructure/Routes/menu.php`

## Kontrak Data, API & Keamanan

- **Endpoint API (`auth:sanctum`, `staff.only`)**:
  - `GET /api/v1/admin/menu` (`throttle:120,1`)
  - `POST /api/v1/admin/menu` (`throttle:30,1`) → `201 Created`
  - `PUT /api/v1/admin/menu/{id}` (`throttle:30,1`) → `200 OK`
  - `PATCH /api/v1/admin/menu/{id}/stock` (`throttle:60,1`) → `200 OK`
- **Keamanan**:
  - Seluruh route berada di grup `middleware(['auth:sanctum', 'staff.only'])`.
  - Validasi `image_url` (bila dikirim) harus berupa URL `http`/`https` atau path asset lokal valid (`/images/...`).

## Spesifikasi Teknis Detail

1. Pada `CreateMenuItemAction`, generate `slug` dari `Str::slug($name)` dengan suffix unik bila sudah ada pada `branch_id` yang sama.
2. Default `branch_id` pada `UpsertMenuItemRequest`: gunakan input `branch_id` jika valid; jika tidak dikirim, fallback ke `$request->user()->assigned_branch_id ?? config('booking.default_branch_id', 'senopati')`.
3. `ToggleMenuStockAction` melakukan update atomik `is_available` saja dan mengembalikan `MenuItemResource` terbaru agar TanStack Query optimistic update frontend dapat menyinkronkan cache dengan akurat.
4. Tulis feature test untuk `admin`/`staff`/`host` (diizinkan), `customer` (`403`), unauthenticated (`401`), validasi `price < 1000` & kategori invalid (`422`), dan sinkronisasi stock toggle ke endpoint client.

## Acceptance Criteria

- [ ] Staff dapat membuat, mengubah, dan me-toggle stok menu per cabang; perubahan stok langsung terlihat pada `GET /api/v1/menu`.
- [ ] Customer biasa dan request anonim ditolak (`403` / `401`) dengan envelope `ApiError`.
- [ ] Kategori `snack` diterima penuh; kategori di luar `MenuCategory` ditolak `422`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="AdminMenuManagerTest|ClientMenuCatalogTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test modul `Menu` (Client & Admin) hijau, PHPStan Level 8 0 error, Pint 0 diff.
