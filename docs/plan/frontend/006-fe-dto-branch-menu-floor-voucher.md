# 006 — [FE-1.2] DTO Cabang, Menu, Floor Plan & Voucher

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-1.2` |
| **Fase** | Fase 1 — Kontrak DTO (Zod + OpenAPI), Mock Fixtures & Zustand Stores |
| **Owner Bot** | `Frontend` *(Kolaborasi kontrak dengan `Backend`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`005-fe-dto-common-auth.md`](./005-fe-dto-common-auth.md) (`FE-1.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (modul baru), **`DG-1` [Locked by Owner]** (`branch_id` fleksibel default `'senopati'` + menu/voucher per cabang), **`DG-2` [Locked by Owner]** (Hold 15 menit), **`DG-5` [Locked by Owner]** (slug `'snack'` & label `Snack`), **`DG-6` [Locked — Opsi A]** (Upgrade `generate-php-dto.mjs` & named schemas) |
| **Referensi** | `.figcraft` `M1–M5f`, `M16`, `M18c`, `A6–A8`, `A13–A15`, `A17–A18`, [`docs/PRD.md`](../../PRD.md#7-architecture-decision-records) ([ADR-0002](../../PRD.md#adr-0002-pessimistic-locking-and-temporary-hold-for-double-booking-prevention), [ADR-0004](../../PRD.md#adr-0004-polling-over-websockets-for-live-floor-map), [ADR-0005](../../PRD.md#adr-0005-coordinate-based-svg-floor-map-over-drag-and-drop-builder)), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/006-fe-dto-branch-menu-floor-voucher.md` |

---

## Tujuan & Konteks Singkat

Mendefinisikan 4 file skema DTO domain pra-pembayaran dan manajemen katalog (`branch.schema.ts`, `menu.schema.ts`, `floor-plan.schema.ts`, `voucher.schema.ts`) sebagai single source of truth untuk seluruh fitur discovery, menu, 2D floor map, voucher, serta halaman manajemen admin.

## Scope & Non-Scope

### In Scope
- Pembuatan `frontend/src/schemas/branch.schema.ts`, `menu.schema.ts`, `floor-plan.schema.ts`, dan `voucher.schema.ts` lengkap dengan `.openapi()` dan `z.infer<>`.
- Validasi ketat integer Rupiah (`z.number().int().nonnegative()`), koordinat meja SVG, dan aturan min spend/max discount voucher.
- Unit test validasi untuk 4 file skema tersebut.

### Out of Scope / Non-Scope
- Skema Reservation, Payment, Profile, Analytics (dikerjakan pada [`FE-1.3`](./007-fe-dto-reservation-payment-profile-analytics.md)).
- Registrasi OpenAPI & pembuatan mock data (dikerjakan pada [`FE-1.4`](./008-fe-openapi-sync-api-v1.md) dan [`FE-1.5`](./009-fe-mock-fixtures-zustand-stores.md)).

## Target File

- **Create**:
  - `frontend/src/schemas/branch.schema.ts`
  - `frontend/src/schemas/menu.schema.ts`
  - `frontend/src/schemas/floor-plan.schema.ts`
  - `frontend/src/schemas/voucher.schema.ts`
  - `frontend/src/schemas/__tests__/catalog-floor-voucher.schema.test.ts`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock di FE paralel dgn BE)**:
  - Branches: `GET /api/v1/branches` (`DG-1`).
  - Menu: `GET /api/v1/menu` *(per `branch_id`)*, `GET /api/v1/menu/{id}`, `GET /api/v1/admin/menu`, `POST /api/v1/admin/menu`, `PUT /api/v1/admin/menu/{id}`, `PATCH /api/v1/admin/menu/{id}/stock` *(dengan `branch_id`)*.
  - Floor Plan: `GET /api/v1/floor-plan/availability`, `POST /api/v1/floor-plan/holds`.
  - Vouchers: `GET /api/v1/vouchers`, `POST /api/v1/vouchers/validate` *(dengan `branch_id`)*, `GET /api/v1/admin/vouchers`, `POST /api/v1/admin/vouchers`, `PUT /api/v1/admin/vouchers/{id}`, `PATCH /api/v1/admin/vouchers/{id}/toggle` *(`{ is_active: boolean }`)*.
- **Skema Zod Lengkap**: Lihat bagian [C. `branch.schema.ts` & `menu.schema.ts`](../references/frontend-dto-schemas.md#c-branchschemats--menuschemats-locked--dg-1-dg-5-per-cabang), [D. `floor-plan.schema.ts`](../references/frontend-dto-schemas.md#d-floor-planschemats-locked--dg-2-svg-718300), dan [E. `voucher.schema.ts`](../references/frontend-dto-schemas.md#e-voucherschemats-locked--per-cabang).
- **Decision Gates**:
  - **`DG-1` [Locked by Owner]** & **Per Cabang [Locked]**: Sertakan `branch_id` fleksibel (default `'senopati'`) di `MenuItemSchema`, `MenuListQuerySchema`, `UpsertMenuItemRequestSchema`, `ToggleMenuStockRequestSchema`, `FloorAvailabilityQuerySchema`, `CreateTableHoldRequestSchema`, dan `ValidateVoucherRequestSchema`.
  - **`DG-2` [Locked by Owner]**: Durasi temporary table hold pada `TableHoldResponseSchema` (`expires_at`) dikunci ke **15 menit** sesuai PRD/ADR-0002.
  - **`DG-5` [Locked by Owner]**: Seragamkan slug kategori **`'snack'`** & label UI **`Snack`** di Client (`M2`) dan Admin (`A13`); di BE divalidasi PHP Backed Enum `MenuCategory`.
  - **`DG-6` [Locked — Opsi A]**: Semua skema & nested object penting wajib memiliki named `.openapi('<SchemaName>')`.

## Spesifikasi Teknis Detail

1. `branch.schema.ts`: `BranchSchema` (`id`, `name`, `tagline`, `address`, `city`, `rating`, `open_hours`, `closing_label`, `whatsapp_concierge`, `hero_image_url`).
2. `menu.schema.ts`: `MenuCategoryEnum` (`'wagyu' | 'seafood' | 'dessert' | 'drinks' | 'snack'` — `DG-5` Locked), `MenuItemSchema` (menyertakan `branch_id`, `price`, `discount_price`, `prep_time_label`, `calories_kcal`, `allergens[]`, `is_halal`, `is_vegetarian`, `is_available`, `is_signature`), `MenuListQuerySchema` (`branch_id?`, `search?`, `category?`, `only_available?`, `is_signature?`), `UpsertMenuItemRequestSchema` (menyertakan `branch_id`), `ToggleMenuStockRequestSchema` (`branch_id`, `is_available`).
3. `floor-plan.schema.ts`: `DiningAreaEnum` (`indoor | outdoor | vip`), `TableShapeEnum` (`round | square | rectangle`), `TableStatusEnum` (`available | reserved | occupied | held`), `AreaSummarySchema`, `TableNodeSchema` (`pos_x` dikunci `0..718`, `pos_y` dikunci `0..300` koordinat absolut SVG `viewBox="0 0 718 300"`, `width?`, `height?`), `TimeSlotOptionSchema`, `FloorAvailabilityQuerySchema`, `FloorAvailabilityResponseSchema`, `CreateTableHoldRequestSchema`, `TableHoldResponseSchema`.
4. `voucher.schema.ts`: `VoucherDiscountTypeEnum`, `VoucherAppliesToEnum`, `VoucherTargetGuestEnum`, `VoucherSchema`, `ValidateVoucherRequestSchema` (menyertakan `branch_id`), `ValidateVoucherResponseSchema`, `UpsertVoucherRequestSchema`, `ToggleVoucherActiveRequestSchema` (`{ is_active: boolean }`).

## Acceptance Criteria

- [ ] Semua field numerik harga memakai `z.number().int().nonnegative()` (Rupiah integer, tanpa floating-point drift).
- [ ] Koordinat meja SVG & aturan min spend/max discount voucher tervalidasi ketat.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/schemas/__tests__/catalog-floor-voucher.schema.test.ts && npm run typecheck
```

- **Gate Lulus**: Unit test validasi 4 domain lulus 100% tanpa error TypeScript.
