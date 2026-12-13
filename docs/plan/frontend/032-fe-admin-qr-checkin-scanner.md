# 032 — [FE-6.5] QR Ticket Check-In Scanner & Manual Lookup (`A12`, `AE1`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-6.5` |
| **Fase** | Fase 6 — Portal Admin / Staff (`A0–A18`, `AE1–AE5`, `AS1–AS8`) |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`030-fe-admin-bookings-optimistic-status.md`](./030-fe-admin-bookings-optimistic-status.md) (`FE-6.3`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`POST /admin/check-in` — mock dulu), **`DG-4` [Locked by Owner]** (Admin v1 `.figcraft` `A0–A18`) |
| **Referensi** | `.figcraft` `A12`, `AE1` (Invalid / Already Used Ticket), `QRCheckinScannerCard`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/032-fe-admin-qr-checkin-scanner.md` |

---

## Tujuan & Konteks Singkat

Membangun halaman check-in tiket QR staf (`/admin/check-in`) berbasis `@yudiel/react-qr-scanner` dengan viewfinder `#E09142`, mekanisme debounce/lock anti double-submit, fallback mulus ke input kode manual (`DB-2026-8412`) saat kamera ditolak/tidak tersedia, serta penanganan error tiket tidak valid/sudah dipakai (`AE1`).

## Scope & Non-Scope

### In Scope
- API & mutation hook check-in (`checkin.api.ts`, `use-qr-checkin.ts`).
- Halaman `QrCheckinPage` (`A12`, `AE1`) terintegrasi dengan `@yudiel/react-qr-scanner`.
- Component test `qr-checkin.test.tsx` (mock scanner, skenario valid & `AE1`).

### Out of Scope / Non-Scope
- Generasi E-Ticket QR untuk customer (`M13`/`M15` dikerjakan pada [`FE-5.2`](./024-fe-payment-confirmed-eticket-lookup.md)).

## Target File

- **Create**:
  - `frontend/src/features/admin/checkin/api/checkin.api.ts`
  - `frontend/src/features/admin/checkin/hooks/use-qr-checkin.ts`
  - `frontend/src/features/admin/checkin/pages/qr-checkin-page.tsx`
  - `frontend/src/features/admin/checkin/__tests__/qr-checkin.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `POST /api/v1/admin/check-in`.
- **Skema DTO Terkait**: `QrCheckInRequestSchema`, `ReservationDetailSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#f-reservationschemats-locked--named-schemas-upcoming-guest--walk-in-security).
- **Desain `.figcraft`**: `A12` (`QRCheckinScannerCard`, reticle viewfinder `#E09142`), `AE1` (`Ticket Already Used` / `Invalid Ticket`).
- **Decision Gates**: **`DG-4` [Locked by Owner]** (cakupan Admin v1 `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1).

## Spesifikasi Teknis Detail

1. Integrasikan `@yudiel/react-qr-scanner` dengan frame viewfinder sudut `#E09142` dan pause scanning saat request validasi sedang berjalan (cegah double-submit dari frame kamera berturut-turut).
2. Tangani error izin kamera ditolak / perangkat tanpa kamera secara elegan (fallback otomatis fokus ke input kode manual `DB-2026-8412`).
3. Saat scan/submit kode: panggil `POST /api/v1/admin/check-in`:
   - Jika valid → tampilkan konfirmasi singkat & arahkan ke `/admin/bookings/$bookingCode` (`A3/A4`).
   - Jika tiket sudah dipakai / tidak valid / dibatalkan → tampilkan state error `AE1` (`Ticket Already Used` / `Invalid Ticket`) dengan tombol "Scan Tiket Lain".

## Acceptance Criteria

- [ ] Scanner memiliki debounce/lock agar 1 QR tidak mengirim beberapa POST beruntun.
- [ ] Fallback input manual berfungsi penuh tanpa membutuhkan kamera.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/admin/checkin/__tests__/qr-checkin.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `qr-checkin.test.tsx` (mock `@yudiel/react-qr-scanner`, skenario valid & `AE1`) dan `npm run verify` lulus.
