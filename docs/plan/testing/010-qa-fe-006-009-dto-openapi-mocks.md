# 010 — [TEST-010] QA Frontend Remaining DTO, OpenAPI Sync & Mock Stores (`FE-006`–`FE-009`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-010` (`010-qa-fe-006-009-dto-openapi-mocks`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`006-fe-dto-branch-menu-floor-voucher.md`](../frontend/006-fe-dto-branch-menu-floor-voucher.md), [`007-fe-dto-reservation-payment-profile-analytics.md`](../frontend/007-fe-dto-reservation-payment-profile-analytics.md), [`008-fe-openapi-sync-api-v1.md`](../frontend/008-fe-openapi-sync-api-v1.md), [`009-fe-mock-fixtures-zustand-stores.md`](../frontend/009-fe-mock-fixtures-zustand-stores.md) |
| **Referensi Plan BE Terkait** | [`003-be-upgrade-php-dto-generator.md`](../backend/003-be-upgrade-php-dto-generator.md), [`024-be-openapi-dto-parity-security-verify-gate.md`](../backend/024-be-openapi-dto-parity-security-verify-gate.md) |
| **Standar Acuan** | [`../references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md), [`../README.md`](../README.md) (`DG-1`, `DG-2`, `DG-5`, `DG-6`) |
| **Target Result** | `docs/result/testing/010-qa-fe-006-009-dto-openapi-mocks.md` |

---

## Tujuan & Referensi

Memverifikasi penyelesaian lapisan kontrak & state Frontend pada [`FE-006`](../frontend/006-fe-dto-branch-menu-floor-voucher.md) s.d. [`FE-009`](../frontend/009-fe-mock-fixtures-zustand-stores.md): kelengkapan Zod DTO domain (`branch`, `menu`, `floor-plan`, `voucher`, `reservation`, `payment`, `profile`, `analytics`), sinkronisasi OpenAPI 3.0.3 (`shared/openapi.json`) dengan named schemas (`DG-6`), validitas mock fixtures terhadap `.parse()` Zod, serta isolasi 3 Zustand stores (`auth.store`, `booking-cart.store`, `walk-in.store`).

## Prasyarat / Environment

- Implementasi `FE-006`–`FE-009` selesai di branch Frontend.
- Node.js & npm dependencies terpasang; gate `cd frontend && npm run verify` dapat dijalankan.

## Skenario Uji

### 1. Happy Path
- Seluruh skema Zod (`branch`, `menu`, `floor-plan`, `voucher`, `reservation`, `payment`, `profile`, `analytics`) terdaftar dengan `.openapi('<NamedSchema>')` untuk seluruh nested object penting (`DG-6`).
- Script generate OpenAPI menghasilkan `shared/openapi.json` valid OpenAPI 3.0.3 dengan seluruh endpoint `/api/v1/*` yang terkunci.
- Seluruh mock fixtures (`senopati`/`kemang`/`pik2`, menu kategori `snack`, koordinat SVG `0..718 × 0..300`, 7 status kanonik reservasi) lolos `.parse()` tanpa error.
- 3 Zustand stores (`auth.store`, `booking-cart.store`, `walk-in.store`) berfungsi independen: perubahan keranjang pre-order tidak memengaruhi state walk-in maupun sesi auth.

### 2. Edge & Error Path
- Validasi Zod menolak kategori `'sides'` (wajib `'snack'`), status `'confirmed'` (wajib `'upcoming'`), koordinat SVG di luar rentang, atau `branch_id` kosong.
- Reset/clear store pada logout atau perpindahan cabang membersihkan state terkait secara bersih tanpa kebocoran data sesi sebelumnya.

### 3. Security & Contract Integrity
- Tidak ada file di `backend/` atau `scripts/` yang dimodifikasi oleh task Frontend (`DG-6`).
- Mock router (`VITE_USE_MOCK=true`) tidak menyimpan token/secret asli dan mematuhi envelope `ApiResponse` (`errors: {}`).

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] Seluruh Zod DTO (`FE-006`–`FE-007`) dan `shared/openapi.json` (`FE-008`) selaras 100% dengan `DG-1`, `DG-2`, `DG-5`, dan `DG-6`.
- [ ] 100% mock fixtures (`FE-009`) lolos validasi `.parse()` terhadap skema Zod masing-masing.
- [ ] 3 Zustand stores (`auth.store`, `booking-cart.store`, `walk-in.store`) terverifikasi terisolasi dengan unit test.
- [ ] `cd frontend && npm run verify` (lint, typecheck, format:check, vitest, build) lulus 100%.
