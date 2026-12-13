# 019 — [FE-4.2] Full Menu Catalog & Dish Detail (`M2–M3f`, `E4`, `S2–S3`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-4.2` |
| **Fase** | Fase 4 — Fitur Client Core: Discovery, Menu, Cart & Interactive 2D Floor Map |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`018-fe-client-splash-discovery-landing.md`](./018-fe-client-splash-discovery-landing.md) (`FE-4.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET /menu`, `GET /menu/{id}` — mock paralel dgn BE), **`DG-1` [Locked by Owner]** & **Per Cabang [Locked]** (`branch_id` + status `Sold Out` per cabang), **`DG-5` [Locked by Owner]** (slug `'snack'` & label UI `Snack`) |
| **Referensi** | `.figcraft` `M2–M2f`, `M3–M3f`, `E4` (Empty Search), `S2`, `S3`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/019-fe-client-menu-catalog-detail.md` |

---

## Tujuan & Konteks Singkat

Membangun katalog menu lengkap (`/menu`) dengan pencarian ter-debounce yang tersinkron ke URL, filter 5 kategori, indikator `Sold Out`, empty search state `E4`, serta halaman detail hidangan (`/menu/$dishId`) lengkap dengan nutrisi, alergen, catatan per item, dan sticky summary bar menuju keranjang pre-order.

## Scope & Non-Scope

### In Scope
- Query hook `use-menu.ts` (daftar menu & detail menu).
- Komponen `MenuCard`, `CategoryFilterBar`, `MenuCatalogPage` (`M2–M2f`), `DishDetailPage` (`M3–M3f`), `MenuSkeleton` (`S2`), dan `DishDetailSkeleton` (`S3`).
- Penanganan state `Sold Out`, empty search `E4`, dan floating summary pill ke `/cart` saat cart tidak kosong.
- Component tests `menu-catalog.test.tsx` & `dish-detail.test.tsx`.

### Out of Scope / Non-Scope
- Halaman Pre-Order Cart, Voucher Picker, & Kitchen Notes (dikerjakan pada [`FE-4.3`](./020-fe-client-cart-vouchers-notes.md)).
- Admin Menu & Stock Manager (dikerjakan pada [`FE-6.6`](./033-fe-admin-menu-stock-vouchers-manager.md)).

## Target File

- **Create**:
  - `frontend/src/features/catalog/hooks/use-menu.ts`
  - `frontend/src/features/catalog/components/menu-card.tsx`
  - `frontend/src/features/catalog/components/category-filter-bar.tsx`
  - `frontend/src/features/catalog/pages/menu-catalog-page.tsx`
  - `frontend/src/features/catalog/pages/dish-detail-page.tsx`
  - `frontend/src/features/catalog/components/menu-skeleton.tsx`
  - `frontend/src/features/catalog/components/dish-detail-skeleton.tsx`
  - `frontend/src/features/catalog/__tests__/menu-catalog.test.tsx`
  - `frontend/src/features/catalog/__tests__/dish-detail.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/menu` (`?branch_id=&search=&category=&only_available=`), `GET /api/v1/menu/{id}`.
- **Skema DTO Terkait**: `MenuCategoryEnum`, `MenuItemSchema` (menyertakan `branch_id`), `MenuListQuerySchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#c-branchschemats--menuschemats-locked--dg-1-dg-5-per-cabang).
- **Desain `.figcraft`**: `M2–M2f`, `M3–M3f`, `E4` (Empty Search), `S2`, `S3`.
- **Decision Gates**: **`DG-5` [Locked by Owner]** (seragamkan slug **`'snack'`** & label UI **`Snack`** di Client `M2` dan Admin `A13`; di BE `varchar` divalidasi PHP Backed Enum `MenuCategory`) & **Per Cabang [Locked]** (kirim `branch_id` aktif dari `useBookingCartStore` untuk menampilkan katalog & status `Sold Out` sesuai cabang terpilih).

## Spesifikasi Teknis Detail

1. `MenuCatalogPage` (`M2–M2f`): SearchInput ter-debounce (`300ms`) tersinkron dengan URL search `?q=&category=`, `VisualCategoryBar` / `FilterChipBar` (`All`, `Wagyu`, `Seafood`, `Dessert`, `Drinks`, `Snack`), overlay badge `Sold Out` (nonaktifkan tombol tambah jika `!is_available`).
2. Jika hasil pencarian kosong → tampilkan `EmptyState` `E4` dengan tombol "Reset Pencarian".
3. `DishDetailPage` (`M3–M3f`): foto 1:1/hero, badge `Chef's Pick`/`Halal`/`Vegetarian`, rating & review count, prep time (`15–20 min`), kalori (`kcal`), daftar chips alergen (`Egg`, `Soy`, `Beef`), input catatan khusus per item (max 150 char), `NumberStepper`, dan `StickyBottomSummaryBar` (`Add to Pre-Order · Rp ...`).
4. Jika keranjang tidak kosong di halaman Catalog, tampilkan floating summary pill menuju `/cart`.

## Acceptance Criteria

- [ ] Menu `Sold Out` tidak bisa ditambahkan ke cart baik dari catalog maupun detail.
- [ ] Filter kategori & kata kunci bertahan saat browser refresh (URL state).

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/catalog/__tests__/menu-catalog.test.tsx src/features/catalog/__tests__/dish-detail.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `menu-catalog.test.tsx` & `dish-detail.test.tsx` serta `npm run verify` lulus.
