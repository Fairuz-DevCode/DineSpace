# 009 — [FE-1.5] Mock Fixtures Realistis & 3 Zustand Stores Terisolasi

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-1.5` |
| **Fase** | Fase 1 — Kontrak DTO (Zod + OpenAPI), Mock Fixtures & Zustand Stores |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`007-fe-dto-reservation-payment-profile-analytics.md`](./007-fe-dto-reservation-payment-profile-analytics.md) (`FE-1.3`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked by Owner]** (`branch_id` default `'senopati'` + menu/voucher per cabang), **`DG-5` [Locked by Owner]** (slug `'snack'` & label `Snack`); mendukung paralelisasi tanpa blocker `Backend` (`VITE_USE_MOCK=true`) |
| **Referensi** | `.figcraft` Pages `05–07`, `frontend/public/images/`, `frontend/src/assets/images/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/009-fe-mock-fixtures-zustand-stores.md` |

---

## Tujuan & Konteks Singkat

Menyediakan mock fixtures 1:1 dengan `.figcraft` (seluruhnya tervalidasi terhadap Zod DTO) + handler router mock, fungsi kalkulasi harga deterministik `pricing.ts` (menghindari typo mockup `A3`), serta 3 Zustand stores yang terisolasi ketat (`auth.store`, `booking-cart.store`, `walk-in.store`) sesuai prinsip *Strict Client / Admin Flow Isolation*.

## Scope & Non-Scope

### In Scope
- Pembuatan 6 file mock fixture (`branches`, `menu`, `floor-plan`, `vouchers`, `reservations`, `analytics`) dan `mock-handlers.ts` yang terintegrasi dengan `api-client.ts`.
- Pembuatan 3 Zustand stores: `auth.store.ts`, `booking-cart.store.ts`, `walk-in.store.ts`.
- Pembuatan `frontend/src/lib/pricing.ts` (perhitungan subtotal, diskon `%` + cap `max_discount`, fixed amount, `min_spend`, `isDepositWaived`, total).
- Unit test validasi seluruh mock terhadap Zod schemas, test `pricing.ts`, dan test isolasi store.

### Out of Scope / Non-Scope
- Implementasi komponen UI maupun TanStack Query hooks per feature (dikerjakan pada Fase 4–6).

## Target File

- **Create**:
  - `frontend/src/lib/mocks/branches.mock.ts`
  - `frontend/src/lib/mocks/menu.mock.ts`
  - `frontend/src/lib/mocks/floor-plan.mock.ts`
  - `frontend/src/lib/mocks/vouchers.mock.ts`
  - `frontend/src/lib/mocks/reservations.mock.ts`
  - `frontend/src/lib/mocks/analytics.mock.ts`
  - `frontend/src/lib/mocks/mock-handlers.ts`
  - `frontend/src/stores/auth.store.ts`
  - `frontend/src/stores/booking-cart.store.ts`
  - `frontend/src/stores/walk-in.store.ts`
  - `frontend/src/lib/pricing.ts`
  - `frontend/src/lib/__tests__/pricing.test.ts`
  - `frontend/src/lib/__tests__/mocks.test.ts`
  - `frontend/src/stores/__tests__/stores.test.ts`

## Kontrak Data, API & Desain

- **Endpoint API (Mock paralel dgn BE)**: Seluruh endpoint domain pada `mock-handlers.ts` mengikuti kontrak final `/api/v1/*` di `shared/openapi.json` — termasuk handler mock `GET /api/v1/config` (`AppConfigResponseSchema` / `FeatureFlagsSchema` dengan 4 flag default `false`: `whatsapp_otp`, `waitlist`, `shift_crud`, `table_coordinate_crud`, selaras `[EXISTING BE]`), envelope `ApiResponse` (termasuk `links` pada paginated response & `errors: {}` pada error), `branch_id` pada menu/voucher, `guest_access_token` pada guest lookup, serta `PaymentStatusResponse`.
- **Skema DTO & View Model**: Seluruh 10 skema DTO + definisi 3 Zustand store pada [bagian I. Client Form / View Model](../references/frontend-dto-schemas.md#i-client-form--view-model-zustand-local-state--non-api).
- **Aset Visual Aktual**: `/images/branches/{senopati,kemang,pik2}.webp`, 6 `/images/menu/*.webp`, `src/assets/images/floor-plan/{indoor,outdoor,vip}.webp`.
- **Decision Gates**: **`DG-1` [Locked by Owner]** (default `branchId: 'senopati'` pada `useBookingCartStore`, mock 3 cabang siap dikontrol feature flag, serta status stok menu per cabang), **`DG-5` [Locked by Owner]** (gunakan slug `'snack'` & label `Snack` untuk item seperti `Crispy Truffle Fries`); catatan gap #8 (hindari typo mockup `A3` `-Rp 3.500`).

## Spesifikasi Teknis Detail

1. Mock fixtures menggunakan aset gambar aktual yang sudah ada (`branches/senopati.webp`, `kemang.webp`, `pik2.webp`; 6 `menu/*.webp` dengan `branch_id` & kategori `'snack'`; `floor-plan/{indoor,outdoor,vip}.webp` dengan koordinat absolut SVG `pos_x` `0..718`, `pos_y` `0..300`), voucher `DINE15`, `WEEKEND50`, `WELCOME10`, booking `DB-2026-8412` (status `'upcoming'`, `dietary_tags` enum `snake_case`, mock `guest_access_token`), data analitik `A1` (`week_of_month` 1..5 deterministik), serta response mock `GET /api/v1/config` (`features: { whatsapp_otp: false, waitlist: false, shift_crud: false, table_coordinate_crud: false }`). Semua mock harus lolos `.parse()` terhadap Zod DTO!
2. `auth.store.ts`: pisahkan state `clientSession` dan `adminSession` (dengan persist key berbeda: `dinebook-client-auth` vs `dinebook-admin-auth`) sehingga login customer tidak pernah membuka portal admin dan sebaliknya.
3. `booking-cart.store.ts`: simpan `branchId`, `items`, `voucher`, `dietaryTags`, `kitchenNotes`, `bookingSelection` (`area`, `date`, `startTime`, `endTime`, `tableId`, `tableCode`, `partySize`), `activeHold` (`holdId`, `expiresAt`), serta action `addItem`, `updateQty`, `setItemNote`, `removeItem`, `applyVoucher`, `clearVoucher`, `setBookingSelection`, `setActiveHold`, `resetBookingFlow`.
4. `walk-in.store.ts`: state terpisah penuh untuk Admin Walk-in (`bookingType`, `guestName`, `guestWhatsapp`, `partySize`, `items`, `voucher`, `floorSelection`, `resetWalkIn`).
5. `pricing.ts`: kalkulasi deterministik (menghindari typo mockup `A3` `-Rp 3.500`).

## Acceptance Criteria

- [ ] Seluruh mock data tervalidasi terhadap Zod schemas (diverifikasi di unit test).
- [ ] Kalkulasi `pricing.ts` menangani persentase dengan `max_discount`, fixed amount, `min_spend`, dan rule `isDepositWaived` (`itemCount > 0` → deposit `Rp 0`, kosong → `Rp 50.000`).
- [ ] Reset `useWalkInStore` tidak memengaruhi `useBookingCartStore` dan sebaliknya.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/stores/__tests__/ src/lib/__tests__/pricing.test.ts src/lib/__tests__/mocks.test.ts && npm run verify
```

- **Gate Lulus Fase 1**: Seluruh 10 file schema Zod lulus test validasi, `npm run openapi:generate` menghasilkan `shared/openapi.json` valid, mock fixtures lengkap, dan unit test kalkulasi cart/voucher lolos.
