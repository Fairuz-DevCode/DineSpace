# 021 — [FE-4.4] Interactive 2D SVG Floor Map Engine (`M5–M5e`, `E3`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-4.4` |
| **Fase** | Fase 4 — Fitur Client Core: Discovery, Menu, Cart & Interactive 2D Floor Map |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`009-fe-mock-fixtures-zustand-stores.md`](./009-fe-mock-fixtures-zustand-stores.md) (`FE-1.5`), [`011-fe-atoms-display-overlays-upload.md`](./011-fe-atoms-display-overlays-upload.md) (`FE-2.2`), [`015-fe-routing-client-portal.md`](./015-fe-routing-client-portal.md) (`FE-3.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET /floor-plan/availability` — mock dulu) |
| **Referensi** | `.figcraft` `M5–M5e`, `E3` (Fully Booked), `Interactive2DFloorMap`, `2DTableNode` (6 varian), [`docs/PRD.md`](../../PRD.md#7-architecture-decision-records) ([ADR-0004](../../PRD.md#adr-0004-polling-over-websockets-for-live-floor-map), [ADR-0005](../../PRD.md#adr-0005-coordinate-based-svg-floor-map-over-drag-and-drop-builder)), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/021-fe-interactive-2d-floor-map-engine.md` |

---

## Tujuan & Konteks Singkat

Membangun mesin peta denah 2D SVG interaktif yang **100% reusable dan stateless terhadap store tertentu** agar dapat dipakai ulang pada 3 fitur berbeda: **Client Booking (`M5`)**, **Client Reschedule (`M16`)**, dan **Admin Walk-in (`A8`)**, lengkap dengan polling ketersediaan `10_000ms` (ADR-0004), deteksi konflik polling, aksesibilitas keyboard penuh, alternatif dropdown (`M5e`), dan penanganan state penuh `E3`.

## Scope & Non-Scope

### In Scope
- API & query hook `floor-plan.api.ts` dan `use-floor-availability.ts` (`refetchInterval: 10_000`, `refetchIntervalInBackground: false`).
- Komponen `InteractiveFloorMap`, `TableNodeSvg` (6 state visual & 3 bentuk meja), `FloorMapLegend`, dan `TableDropdown` (`M5e`).
- Penanganan penuh state `E3` (Fully Booked) + saran slot terdekat & peringatan konflik polling.
- Component test `interactive-floor-map.test.tsx`.

### Out of Scope / Non-Scope
- Halaman pembungkus booking floor map, calendar/slot picker, pembuatan hold, dan halaman deposit `M6` (dikerjakan pada [`FE-4.5`](./022-fe-floor-map-booking-hold-deposit.md)).
- Drag-and-drop table coordinate builder & Admin Table Coordinate CRUD (di luar scope v1 sesuai ADR-0005 & `DG-4` [Locked by Owner]).

## Target File

- **Create**:
  - `frontend/src/features/floor-plan/api/floor-plan.api.ts`
  - `frontend/src/features/floor-plan/hooks/use-floor-availability.ts`
  - `frontend/src/features/floor-plan/components/interactive-floor-map.tsx`
  - `frontend/src/features/floor-plan/components/table-node-svg.tsx`
  - `frontend/src/features/floor-plan/components/floor-map-legend.tsx`
  - `frontend/src/features/floor-plan/components/table-dropdown.tsx`
  - `frontend/src/features/floor-plan/__tests__/interactive-floor-map.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/floor-plan/availability`.
- **Skema DTO Terkait**: `DiningAreaEnum`, `TableShapeEnum`, `TableStatusEnum`, `AreaSummarySchema`, `TableNodeSchema` (`pos_x` `0..718`, `pos_y` `0..300` absolut SVG), `TimeSlotOptionSchema`, `FloorAvailabilityQuerySchema`, `FloorAvailabilityResponseSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#d-floor-planschemats-locked--dg-2-svg-718300).
- **Desain `.figcraft`**: `M5–M5e`, `E3`, `Interactive2DFloorMap` (`<svg viewBox="0 0 718 300">`), `2DTableNode` (6 varian), gambar denah `src/assets/images/floor-plan/{indoor,outdoor,vip}.webp`.
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. `InteractiveFloorMap` (reusable untuk **Client Booking `M5`**, **Client Reschedule `M16`**, dan **Admin Walk-in `A8`**):
   - Terima props generik: `area`, `tables`, `selectedTableId`, `onSelectTable`, `partySize`, `isLoading`.
   - Render `<svg viewBox="0 0 718 300">` responsif (dengan fallback/background denah `floor-plan/{indoor,outdoor,vip}.webp`), landmark arsitektural (`MAIN ENTRANCE`, `BAR & OPEN KITCHEN`, `VIP LOUNGE`), serta node meja berdasarkan koordinat absolut SVG `pos_x` (`0..718`), `pos_y` (`0..300`), dan `shape` (`round`, `square`, `rectangle`).
   - 6 state visual node meja (`available`, `selected` Warm Amber `#C87A2B`/`#E09142`, `reserved`, `occupied`, `held`, `insufficient_capacity` jika `table.capacity < partySize`).
   - Aksesibilitas penuh: setiap node meja dapat difokus via Tab/Enter/Space (`role="button"`, `aria-pressed`, `aria-disabled`, `aria-label="Meja T2 Indoor kapasitas 4 orang tersedia"`), ditambah `TableDropdown` (`M5e`) sebagai alternatif non-visual/cepat.
2. `useFloorAvailability`: TanStack Query dengan `refetchInterval: 10_000` (ADR-0004) dan `refetchIntervalInBackground: false`. Jika meja yang dipilih pengguna berubah status menjadi `reserved/held` saat polling, tampilkan `AlertInlineBanner` peringatan dan reset pilihan meja.
3. Jika seluruh meja di tanggal & slot tersebut penuh → tampilkan banner/state `E3` (Fully Booked) dengan saran slot terdekat yang tersedia.

## Acceptance Criteria

- [ ] Komponen `InteractiveFloorMap` 100% stateless terhadap store tertentu sehingga dapat dipakai ulang di `M5`, `M16`, dan `A8`.
- [ ] Node `reserved`, `occupied`, `held`, dan kapasitas kurang tidak dapat dipilih.
- [ ] Polling berhenti saat tab browser tidak aktif dan tidak menghapus pilihan meja yang masih valid.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/floor-plan/__tests__/interactive-floor-map.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `interactive-floor-map.test.tsx` (klik, keyboard, polling conflict, kapasitas) dan `npm run verify` lulus.
