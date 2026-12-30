# 013 — [TEST-013] QA Frontend 2D SVG Floor Map & Booking Hold 15m (`FE-021`–`FE-022`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-013` (`013-qa-fe-021-022-floor-map-booking-hold`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`021-fe-interactive-2d-floor-map-engine.md`](../frontend/021-fe-interactive-2d-floor-map-engine.md), [`022-fe-floor-map-booking-hold-deposit.md`](../frontend/022-fe-floor-map-booking-hold-deposit.md) |
| **Referensi Plan BE Terkait** | [`012-be-floor-plan-schema-availability.md`](../backend/012-be-floor-plan-schema-availability.md), [`013-be-floor-plan-pessimistic-hold-scheduler.md`](../backend/013-be-floor-plan-pessimistic-hold-scheduler.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`DG-1`, `DG-2`, SVG `viewBox="0 0 718 300"`) |
| **Target Result** | `docs/result/testing/013-qa-fe-021-022-floor-map-booking-hold.md` |

---

## Tujuan & Referensi

Memverifikasi engine peta lantai 2D interaktif dan alur penguncian meja pada [`FE-021`](../frontend/021-fe-interactive-2d-floor-map-engine.md) serta [`FE-022`](../frontend/022-fe-floor-map-booking-hold-deposit.md): rendering SVG `viewBox="0 0 718 300"` (zoom/pan/area tabs), pemilihan tanggal/slot/jumlah tamu, pembuatan temporary table hold **15 menit** (`DG-2`), dan gerbang Table Deposit (`M6`) bagi tamu tanpa pre-order menu.

## Prasyarat / Environment

- Implementasi `FE-021`–`FE-022` selesai.
- Gate `cd frontend && npm run verify` siap dijalankan.

## Skenario Uji

### 1. Happy Path
- **2D SVG Floor Map (`FE-021`)**: Peta merender seluruh meja sesuai koordinat absolut `pos_x`/`pos_y` (`718×300`), membedakan visual status (`available`, `selected`, `held`, `booked`), dan mendukung perpindahan area/lantai serta zoom/pan.
- **Booking Hold & Deposit (`FE-022`)**: Pemilihan tanggal, slot waktu, party size, dan meja tersedia memicu `POST /api/v1/floor-plan/holds`, menampilkan countdown **15:00** dari `constants.ts` (`DG-2`), dan meneruskan ke Checkout (Pre-Order) atau Deposit Gate (`M6`) bila keranjang kosong.

### 2. Edge & Error Path
- Meja berstatus `held`/`booked` atau berkapasitas kurang dari `party_size` tidak dapat dipilih dan menampilkan tooltip/feedback yang jelas.
- Seluruh meja penuh pada slot tertentu menampilkan state kosong (`E3`) dengan saran ganti slot/tanggal.
- Konflik hold dari API (`409`/`422`) menampilkan notifikasi dan me-refresh ketersediaan peta secara otomatis.

### 3. A11y & Responsive
- Setiap meja interaktif pada SVG dapat diakses melalui keyboard (`tabIndex`, `Enter`/`Space`) dengan `aria-label` informatif (nomor meja, kapasitas, status).
- Peta tetap responsif dan dapat dioperasikan dengan baik pada viewport `390px`, `768px`, dan `1440px`.

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] Engine 2D SVG Floor Map (`M5–M5e`, `E3`) merender akurat pada `viewBox="0 0 718 300"` di semua breakpoint.
- [ ] Alur hold meja menampilkan timer konsisten **15 menit** (`DG-2`) dan menangani alur Pre-Order maupun Deposit Gate (`M6`).
- [ ] Aksesibilitas keyboard & screen-reader pada node meja SVG terverifikasi.
- [ ] `cd frontend && npm run verify` lulus 100%.
