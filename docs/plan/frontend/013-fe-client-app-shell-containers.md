# 013 — [FE-2.4] Client App Shell & Responsive Container System (`04 - Organisms`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-2.4` |
| **Fase** | Fase 2 — Design System: Shared Atoms, Molecules & App Shells (`02–04`) |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`012-fe-shared-feedback-commerce-molecules.md`](./012-fe-shared-feedback-commerce-molecules.md) (`FE-2.3`) |
| **Dependensi Lintas Bot & Decision Gates** | Tidak ada blocker backend |
| **Referensi** | `.figcraft` `DesktopLeftSidebar` (`240px`), `FloatingBottomNav` (`358×58` / `480×58`), Pages `05–07` (`390/768/1440px`), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/013-fe-client-app-shell-containers.md` |

---

## Tujuan & Konteks Singkat

Membangun kerangka navigasi dan sistem container responsif 3-tier untuk **Client Portal** (`Mobile 390px`, `Tablet 768px`, `Desktop 1440px`) yang terisolasi ketat dari navigasi Admin, termasuk `FloatingBottomNav` dengan badge keranjang live, `DesktopLeftSidebar` `240px`, dan `SubPageHeader`.

## Scope & Non-Scope

### In Scope
- Pembuatan `client-shell.tsx`, `client-sidebar.tsx`, `floating-bottom-nav.tsx`, `sub-page-header.tsx`, dan `page-container.tsx` (3 tier width: `full`, `focal`, `narrow`).
- Sinkronisasi live badge jumlah item tab `Cart` dengan `useBookingCartStore`.
- Logika penyembunyian bottom nav pada sub-halaman transaksional penuh (Checkout, Floor Map, Detail Dish, Notes).
- Component test `client-shell.test.tsx`.

### Out of Scope / Non-Scope
- Admin App Shell & pembersihan `__root.tsx` (dikerjakan pada [`FE-2.5`](./014-fe-admin-app-shell-root-cleanup.md)).
- Wiring pathless layout route `_client.tsx` (dikerjakan pada [`FE-3.1`](./015-fe-routing-client-portal.md)).

## Target File

- **Create**:
  - `frontend/src/components/layout/client-shell.tsx`
  - `frontend/src/components/layout/client-sidebar.tsx`
  - `frontend/src/components/layout/floating-bottom-nav.tsx`
  - `frontend/src/components/layout/sub-page-header.tsx`
  - `frontend/src/components/layout/page-container.tsx`
  - `frontend/src/components/layout/__tests__/client-shell.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada.
- **Store Terkait**: `useBookingCartStore` (`itemCount`) dari [`FE-1.5`](./009-fe-mock-fixtures-zustand-stores.md).
- **Desain `.figcraft`**: Page `04 - Organisms` (`DesktopLeftSidebar`, `FloatingBottomNav`) & Pages `05–07` (`390px` margin `16px`, `768px` margin `40px`, `1440px` sidebar `240px` + `1072px` / `880px` / `520px` containers).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. **Mobile (`390px`, margin `16px`) & Tablet (`768px`, margin `40px`)**: `FloatingBottomNav` melayang (`h-[58px]`, max-w `358px` mobile / `480px` tablet, `rounded-full`, shadow warm) dengan tab Client (`Home`, `Menu`, `Cart` + badge jumlah item, `Bookings`, `Profile`). Sembunyikan bottom nav pada sub-halaman transaksional penuh (Checkout, Floor Map, Detail Dish, Notes) sesuai `.figcraft`.
2. **Desktop (`1440px` / `lg+`)**: Persistent Left Sidebar `240px` + main content area fleksibel dengan 3 Tier Container di `page-container.tsx`:
   - `tier="full"` (`max-w-[1072px]` — Discovery, Menu Grid, Cart Split)
   - `tier="focal"` (`max-w-[880px]` — Floor Map, Checkout, E-Ticket, Profile Forms)
   - `tier="narrow"` (`max-w-[520px]` — Empty/Error States, Auth Cards)
3. `sub-page-header.tsx`: tombol back bundar `38×38` (`aria-label="Kembali"`) + judul halaman + slot action kanan opsional.

## Acceptance Criteria

- [ ] Navigasi Client tidak pernah menampilkan link ke `/admin/*`.
- [ ] Badge jumlah item di tab `Cart` sinkron live dengan `useBookingCartStore`.
- [ ] Active route state jelas secara visual dan `aria-current="page"`.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/components/layout/__tests__/client-shell.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `client-shell.test.tsx` lulus dan pengecekan visual 3 breakpoint bersih.
