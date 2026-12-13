# 020 — [FE-4.3] Pre-Order Cart, Voucher Picker & Kitchen/Dietary Notes (`M4–M4c`, `E5`, `S4–S5`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-4.3` |
| **Fase** | Fase 4 — Fitur Client Core: Discovery, Menu, Cart & Interactive 2D Floor Map |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`019-fe-client-menu-catalog-detail.md`](./019-fe-client-menu-catalog-detail.md) (`FE-4.2`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET /vouchers`, `POST /vouchers/validate` — mock dulu) |
| **Referensi** | `.figcraft` `M4`, `M4b`, `M4c`, `E5` (Empty Cart), `S4`, `S5`, `PreorderCartSplitLayout`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/020-fe-client-cart-vouchers-notes.md` |

---

## Tujuan & Konteks Singkat

Membangun seluruh alur keranjang pre-order (`/cart`), pemilihan/validasi voucher promo (`/cart/vouchers`), dan catatan dapur & preferensi diet (`/cart/notes`) yang responsif (termasuk 2-col split layout di desktop) serta terintegrasi deterministik dengan `pricing.ts` dan `useBookingCartStore`.

## Scope & Non-Scope

### In Scope
- API & hooks voucher (`voucher.api.ts`, `use-vouchers.ts`).
- Komponen `CartItemRow`, `OrderSummaryCard`, `VoucherCard`, `CartPage` (`M4`), `VouchersPage` (`M4b`), `KitchenNotesPage` (`M4c`), dan `CartSkeleton` (`S4`/`S5`).
- Empty Cart state `E5` dengan 2 jalur CTA (jelajahi menu vs booking meja saja dengan deposit `Rp 50.000`).
- Component tests `cart-page.test.tsx` & `vouchers-page.test.tsx`.

### Out of Scope / Non-Scope
- Interactive 2D SVG Floor Map & pembuatan table hold (dikerjakan pada [`FE-4.4`](./021-fe-interactive-2d-floor-map-engine.md) dan [`FE-4.5`](./022-fe-floor-map-booking-hold-deposit.md)).
- Admin Voucher Manager (`A17–A18` dikerjakan pada [`FE-6.6`](./033-fe-admin-menu-stock-vouchers-manager.md)).

## Target File

- **Create**:
  - `frontend/src/features/cart/api/voucher.api.ts`
  - `frontend/src/features/cart/hooks/use-vouchers.ts`
  - `frontend/src/features/cart/components/cart-item-row.tsx`
  - `frontend/src/features/cart/components/order-summary-card.tsx`
  - `frontend/src/features/cart/components/voucher-card.tsx`
  - `frontend/src/features/cart/pages/cart-page.tsx`
  - `frontend/src/features/cart/pages/vouchers-page.tsx`
  - `frontend/src/features/cart/pages/kitchen-notes-page.tsx`
  - `frontend/src/features/cart/components/cart-skeleton.tsx`
  - `frontend/src/features/cart/__tests__/cart-page.test.tsx`
  - `frontend/src/features/cart/__tests__/vouchers-page.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/vouchers`, `POST /api/v1/vouchers/validate` *(wajib menyertakan `branch_id` aktif)*.
- **Skema DTO Terkait**: `VoucherSchema`, `ValidateVoucherRequestSchema` (dengan `branch_id`), `ValidateVoucherResponseSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#e-voucherschemats-locked--per-cabang) serta `DietaryTagEnum` (`snake_case`) pada [`common.schema.ts`](../references/frontend-dto-schemas.md#a-commonschemats-locked).
- **Desain `.figcraft`**: `M4`, `M4b`, `M4c`, `E5` (Empty Cart), `S4`, `S5`, `PreorderCartSplitLayout`.
- **Decision Gates**: **`DG-1` [Locked by Owner]** & **Per Cabang [Locked]** (sertakan `branch_id` saat memvalidasi voucher; perhitungan promo wajib deterministik via `pricing.ts`).

## Spesifikasi Teknis Detail

1. `CartPage` (`M4`):
   - Responsif: 1-col mobile, 2-col grid tablet, **2-col split desktop** (daftar item kiri + `OrderSummaryCard` sticky kanan) + `+` FAB menuju `/menu`.
   - Jika cart kosong → tampilkan `EmptyState` `E5` dengan 2 aksi: "Jelajahi Menu" (`/menu`) atau "Booking Meja Saja (Deposit Rp 50.000)" (`/book/floor-map`).
   - Tampilkan badge hijau **`Table Deposit Waived ✓`** ketika `itemCount > 0`.
   - Link ke `/cart/vouchers` (Voucher terpilih / Apply Promo) dan `/cart/notes` (preview chips dietary & catatan).
2. `VouchersPage` (`M4b`): input manual kode promo (`PromoCodeInput`) + daftar `VoucherCard` (`DINE15`, `WEEKEND50`, `WELCOME10`) dengan validasi `branch_id`, `min_spend`, `applies_to`, dan error state kode tidak valid/kedaluwarsa via `POST /api/v1/vouchers/validate`.
3. `KitchenNotesPage` (`M4c`): toggle quick chips berbasis `DietaryTagEnum` (`snake_case`: `halal`, `no_garlic`, `less_spicy`, `birthday`, `no_peanuts`, `baby_chair`, ditampilkan dengan label UI `Halal Only`, `No Garlic`, `Less Spicy`, `Birthday`, `Nut Allergy`, `Baby Chair`) + `Textarea` max 250 karakter, simpan ke `useBookingCartStore`.

## Acceptance Criteria

- [ ] Mengubah qty menjadi `0` menghapus item dengan lancar; saat item terakhir dihapus tampil `E5`.
- [ ] Diskon voucher selalu dihitung ulang otomatis saat qty item berubah dan tidak pernah membuat total negatif.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/cart/__tests__/cart-page.test.tsx src/features/cart/__tests__/vouchers-page.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `cart-page.test.tsx` & `vouchers-page.test.tsx` serta `npm run verify` lulus.
