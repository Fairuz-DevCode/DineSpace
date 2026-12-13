# 018 — [FE-4.1] Splash & Discovery Landing Page (`M0`, `M1–M1f`, `S1`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-4.1` |
| **Fase** | Fase 4 — Fitur Client Core: Discovery, Menu, Cart & Interactive 2D Floor Map |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`009-fe-mock-fixtures-zustand-stores.md`](./009-fe-mock-fixtures-zustand-stores.md) (`FE-1.5`), [`015-fe-routing-client-portal.md`](./015-fe-routing-client-portal.md) (`FE-3.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET /branches`, `GET /menu` — mock via `VITE_USE_MOCK=true`), **`DG-1` [Locked by Owner]** (`branch_id` fleksibel default `'senopati'`, visibilitas cabang lain dikontrol feature flag) |
| **Referensi** | `.figcraft` `M0`, `M1`, `M1c–M1f`, `S1`, `HeroBranchAutoCarousel`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/018-fe-client-splash-discovery-landing.md` |

---

## Tujuan & Konteks Singkat

Membangun halaman utama Discovery Customer (`/`) mencakup splash ringan (`M0`), Hero Branch Auto-Carousel 3 cabang (`Senopati`, `Kemang`, `PIK 2`), Quick Area Selector (`Indoor`, `Outdoor`, `VIP`), Signature Menu Section dengan tombol cepat `+ Add` ke keranjang pre-order, serta `HomeSkeleton` (`S1`).

## Scope & Non-Scope

### In Scope
- API client & TanStack Query hook `catalog.api.ts` & `use-branches.ts`.
- Komponen `HeroBranchAutoCarousel`, `QuickAreaSelector`, `SignatureMenuSection`, `HomePage`, dan `HomeSkeleton` (`S1`).
- Integrasi langsung ke `useBookingCartStore` (aktif `branchId` & aksi cepat `+ Add`).
- Component test `home-page.test.tsx`.

### Out of Scope / Non-Scope
- Full Menu Catalog & Dish Detail (`M2–M3f` dikerjakan pada [`FE-4.2`](./019-fe-client-menu-catalog-detail.md)).
- Implementasi endpoint Laravel `GET /api/v1/branches` (wewenang bot `Backend`).

## Target File

- **Create**:
  - `frontend/src/features/catalog/api/catalog.api.ts`
  - `frontend/src/features/catalog/hooks/use-branches.ts`
  - `frontend/src/features/catalog/components/hero-branch-carousel.tsx`
  - `frontend/src/features/catalog/components/quick-area-selector.tsx`
  - `frontend/src/features/catalog/components/signature-menu-section.tsx`
  - `frontend/src/features/catalog/pages/home-page.tsx`
  - `frontend/src/features/catalog/components/home-skeleton.tsx`
  - `frontend/src/features/catalog/__tests__/home-page.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/branches`, `GET /api/v1/menu` (filter `branch_id` & `is_signature: true`), `GET /api/v1/floor-plan/availability` (ringkasan area).
- **Skema DTO Terkait**: `BranchSchema`, `MenuItemSchema`, `AreaSummarySchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#c-branchschemats--menuschemats-locked--dg-1-dg-5-per-cabang).
- **Desain `.figcraft`**: `M0`, `M1–M1f`, `S1`, `HeroBranchAutoCarousel` (aset gambar `/images/branches/{senopati,kemang,pik2}.webp`).
- **Decision Gate `DG-1` [Locked by Owner]**: Gunakan `branch_id` fleksibel di DTO dengan default `'senopati'`; visibilitas cabang lain di carousel dikontrol via feature flag tanpa mengubah skema.

## Spesifikasi Teknis Detail

1. `HeroBranchAutoCarousel`: auto-slide 3 cabang (`Senopati`, `Kemang`, `PIK 2`, gambar dari `/images/branches/*.webp`), pause saat hover/focus, indikator dot, klik tombol/slide mengubah `branchId` aktif di store (hormat `DG-1` [Locked by Owner]: default `'senopati'`, cabang lain dapat dikontrol via feature flag).
2. `QuickAreaSelector`: 3 kartu area (`Indoor`, `Outdoor`, `VIP`) dengan jumlah meja tersedia & rentang kursi; klik langsung navigasi ke `/book/floor-map?area=<code>`.
3. `SignatureMenuSection`: menampilkan menu `is_signature: true` dalam grid responsif (1-col mobile, 2-col tablet, 3-col desktop) dengan tombol cepat `+ Add` ke `useBookingCartStore` dan link ke `/menu/$dishId`.
4. `HomeSkeleton` (`S1`): parity layout hero + area cards + signature cards.

## Acceptance Criteria

- [ ] Carousel mendukung swipe/klik indikator dan berhenti saat `prefers-reduced-motion`.
- [ ] Klik `+ Add` langsung memperbarui badge keranjang di navigasi.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/catalog/__tests__/home-page.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `home-page.test.tsx` dan `npm run verify` lulus.
