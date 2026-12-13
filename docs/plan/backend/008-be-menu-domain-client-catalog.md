# 008 — [BE-2.2] Modul `Menu` Client Catalog (`MenuCategory` Backed Enum `snack` & `GET /api/v1/menu*`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-2.2` |
| **Fase** | Fase 2 — Modul Master & Katalog Multi-Branch: Branch, Menu & Voucher |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`007-be-branch-module-multi-branch.md`](./007-be-branch-module-multi-branch.md) (`BE-2.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (`branch_id` pada menu/stock), **`DG-5` [Locked]** (`MenuCategory` Backed Enum dengan slug `snack` + kolom `varchar`), `Frontend` (`FE-1.2` `menu.schema.ts`, `FE-4.2` `M2–M3f`) |
| **Referensi** | `backend/app/Modules/Branch/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#c-branchschemats--menuschemats-locked--dg-1-dg-5-per-cabang) |
| **Pasangan Result** | `docs/result/backend/008-be-menu-domain-client-catalog.md` |

---

## Tujuan & Konteks Singkat

Membangun modul domain **`Menu`** beserta PHP 8.3 Backed Enum `MenuCategory` (`wagyu`, `seafood`, `dessert`, `drinks`, `snack` — **`DG-5` Locked**), skema tabel `menu_items` berbasis `branch_id` (**`DG-1` Locked**) dengan kolom `category varchar(32)`, serta endpoint katalog publik Client Portal `GET /api/v1/menu` dan `GET /api/v1/menu/{id}`.

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/Menu/` + registrasi `MenuModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
- PHP 8.3 Backed Enum `App\Modules\Menu\Domain\Enums\MenuCategory: string` dengan tepat 5 case: `WAGYU = 'wagyu'`, `SEAFOOD = 'seafood'`, `DESSERT = 'dessert'`, `DRINKS = 'drinks'`, `SNACK = 'snack'` (metode helper `label()` dan `values()`).
- Migration tabel `menu_items`:
  - `id` (`uuid`, primary key)
  - `branch_id` (`string(32)`, FK → `branches.id` cascadeOnDelete)
  - `name` (`string(120)`)
  - `slug` (`string(140)`) — unique composite `(branch_id, slug)`
  - `category` (`string(32)`, indexed — **varchar**, bukan DB ENUM sesuai `DG-5`)
  - `description` (`text`)
  - `short_description` (`string(200)`, nullable)
  - `price` (`unsignedInteger` — integer Rupiah)
  - `discount_price` (`unsignedInteger`, nullable)
  - `image_url` (`string(500)`, nullable)
  - `rating` (`decimal(2, 1)`, nullable)
  - `review_count` (`unsignedInteger`, default `0`)
  - `badge_label` (`string(60)`, nullable)
  - `prep_time_label` (`string(40)`, default `'15–20 min'`)
  - `calories_kcal` (`unsignedSmallInteger`, nullable)
  - `allergens` (`json`)
  - `is_halal` (`boolean`, default `true`)
  - `is_vegetarian` (`boolean`, default `false`)
  - `is_available` (`boolean`, default `true`)
  - `is_signature` (`boolean`, default `false`)
  - `timestamps` & `softDeletes`
  - Composite index `(branch_id, category, is_available)` dan `(branch_id, is_signature)`.
- Model `MenuItem` (`HasUuids`, `SoftDeletes`, cast `category => MenuCategory::class`, `allergens => 'array'`, `price => 'integer'`, `rating => 'float'`), `MenuItemFactory`, `MenuRepositoryInterface` + `MenuRepository`.
- Endpoint Client:
  - `GET /api/v1/menu`: mendukung query `branch_id` (default `'senopati'`), `search` (nama/deskripsi), `category` (`MenuCategory` enum), `only_available` (boolean), `is_signature` (boolean).
  - `GET /api/v1/menu/{id}`: detail dish lengkap (return `404 RESOURCE_NOT_FOUND` bila UUID tidak ditemukan atau soft-deleted).

### Out of Scope / Non-Scope
- Endpoint Admin CRUD Menu & Stock Toggle (`GET/POST/PUT /api/v1/admin/menu`, `PATCH .../stock`) — dikerjakan pada [`BE-2.3`](./009-be-admin-menu-stock-manager.md).
- Upload gambar menu S3 — dikerjakan pada [`BE-5.4`](./021-be-media-presigned-s3-upload.md).

## Target File

- **Create**:
  - `backend/app/Modules/Menu/Domain/Enums/MenuCategory.php`
  - `backend/app/Modules/Menu/Database/Migrations/2026_12_23_000004_create_menu_items_table.php`
  - `backend/app/Modules/Menu/Database/Factories/MenuItemFactory.php`
  - `backend/app/Modules/Menu/Infrastructure/Models/MenuItem.php`
  - `backend/app/Modules/Menu/Infrastructure/Repositories/MenuRepositoryInterface.php`
  - `backend/app/Modules/Menu/Infrastructure/Repositories/MenuRepository.php`
  - `backend/app/Modules/Menu/Application/Actions/ListClientMenuAction.php`
  - `backend/app/Modules/Menu/Application/Actions/GetMenuItemDetailAction.php`
  - `backend/app/Modules/Menu/Infrastructure/Http/Controllers/ClientMenuController.php`
  - `backend/app/Modules/Menu/Infrastructure/Http/Requests/MenuListQueryRequest.php`
  - `backend/app/Modules/Menu/Infrastructure/Http/Resources/MenuItemResource.php`
  - `backend/app/Modules/Menu/Infrastructure/Providers/MenuModuleServiceProvider.php`
  - `backend/app/Modules/Menu/Infrastructure/Routes/menu.php`
  - `backend/tests/Feature/Menu/ClientMenuCatalogTest.php`
- **Modify**:
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `GET /api/v1/menu` *(Public, `throttle:120,1`)* — query: `branch_id?`, `search?`, `category?`, `only_available?`, `is_signature?`.
  - `GET /api/v1/menu/{id}` *(Public, `throttle:120,1`)* — UUID path param.
- **Kontrak `MenuItemResource`**: Memetakan seluruh 18 field `MenuItemSchema` (`id`, `branch_id`, `name`, `slug`, `category`, `description`, `short_description`, `price`, `discount_price`, `image_url`, `rating`, `review_count`, `badge_label`, `prep_time_label`, `calories_kcal`, `allergens`, `is_halal`, `is_vegetarian`, `is_available`, `is_signature`) dengan nilai Rupiah bertipe `int`.
- **Validasi Query**: Parameter `category` yang di luar 5 nilai `MenuCategory` (mis. `'sides'` lama) ditolak `422 VALIDATION_ERROR`.
- **Decision Gates**: Mengunci `DG-1` dan `DG-5` (`snack` + `varchar`).

## Spesifikasi Teknis Detail

1. Buat Backed Enum `MenuCategory: string` dengan 5 nilai kanonis termasuk `SNACK = 'snack'`.
2. Buat migration `menu_items` dengan kolom `category` bertipe `string('category', 32)` (bukan enum DB) dan FK `branch_id` ke `branches.id`.
3. Implementasikan `MenuRepositoryInterface` termasuk helper `findManyByIdsForBranch(array $ids, string $branchId): Collection` agar nanti dipakai aman oleh modul `Reservation` (ADR-0001).
4. Pastikan `ClientMenuController@index` menyertakan item `is_available = false` secara default (agar frontend `M2` dapat merender badge `Sold Out`), dan hanya menyaringnya saat `only_available=true`.
5. Tulis feature test filter per `branch_id`, `search`, `category=snack`, `only_available=true`, detail `200`, dan invalid UUID / tidak ditemukan `404`.

## Acceptance Criteria

- [ ] `GET /api/v1/menu?branch_id=senopati&category=snack` mengembalikan item kategori `snack` khusus cabang `senopati` dalam envelope `ApiResponse::success`.
- [ ] Item `is_available = false` tetap tampil pada query default (`Sold Out`) dan tersembunyi saat `only_available=true`.
- [ ] `GET /api/v1/menu/{id}` mengembalikan `200` untuk UUID valid dan `404` (`RESOURCE_NOT_FOUND`, `"errors":{}`) untuk ID tidak valid.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="ClientMenuCatalogTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh feature test katalog menu hijau, PHPStan Level 8 0 error, Pint 0 diff.
