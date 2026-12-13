# 023 — [FE-5.1] Midtrans Checkout: Pilih Metode & Instruksi Bayar Aktif (`M10–M11c`, `E1–E2`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-5.1` |
| **Fase** | Fase 5 — Checkout Midtrans, Customer Auth & Self-Service Management |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`022-fe-floor-map-booking-hold-deposit.md`](./022-fe-floor-map-booking-hold-deposit.md) (`FE-4.5`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`POST /payments`, `GET /payments/:id/status` — mock dulu), **`DG-2` [Locked by Owner]** (Hold **15 menit** & copy `E1` Hold Expired wajib konsisten dengan 15 menit) |
| **Referensi** | `.figcraft` `M10–M10c`, `M11–M11c`, `E1` (Hold Expired), `E2` (Payment Failed), `CheckoutPaymentSummaryCard`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/023-fe-midtrans-checkout-instructions.md` |

---

## Tujuan & Konteks Singkat

Membangun seluruh pengalaman pembayaran Midtrans (`/payment/$reservationId`) meliputi pemilihan 11 kanal pembayaran (6 Bank VA, 3 E-Wallet/QRIS, 2 PayLater), layar instruksi bayar aktif dengan live countdown hold **15 menit** (`DG-2` Locked), copy VA, render & simpan PNG QRIS (`qrcode.react`), polling status tiap `5_000ms`, serta penanganan transisi sukses (`M12`), hold expired (`E1`), dan gagal (`E2`).

## Scope & Non-Scope

### In Scope
- API & hooks pembayaran (`payment.api.ts`, `use-payment.ts`).
- Komponen `PaymentMethodAccordion`, `PaymentInstructionVa`, `PaymentInstructionQris`, `PaymentInstructionPaylater`, dan `PaymentCheckoutPage` (reusable pula oleh Admin Walk-in di [`FE-6.4`](./031-fe-admin-walk-in-wizard.md)).
- Tombol simulasi dev khusus mode `VITE_USE_MOCK=true` ("Simulasikan Bayar Sukses" / "Simulasikan Gagal").
- Component test `payment-checkout.test.tsx`.

### Out of Scope / Non-Scope
- Halaman Payment Confirmed (`M12`), Digital E-Ticket (`M13`), dan Guest Lookup (`E6`) (dikerjakan pada [`FE-5.2`](./024-fe-payment-confirmed-eticket-lookup.md)).
- Webhook Midtrans di backend Laravel.

## Target File

- **Create**:
  - `frontend/src/features/payment/api/payment.api.ts`
  - `frontend/src/features/payment/hooks/use-payment.ts`
  - `frontend/src/features/payment/components/payment-method-accordion.tsx`
  - `frontend/src/features/payment/components/payment-instruction-va.tsx`
  - `frontend/src/features/payment/components/payment-instruction-qris.tsx`
  - `frontend/src/features/payment/components/payment-instruction-paylater.tsx`
  - `frontend/src/features/payment/pages/payment-checkout-page.tsx`
  - `frontend/src/features/payment/__tests__/payment-checkout.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `POST /api/v1/payments`, `GET /api/v1/payments/{id}/status` *(di backend dilengkapi `POST /api/v1/payments/midtrans/webhook` tanpa `auth:sanctum`, bebas CSRF, verifikasi `signature_key`)*.
- **Skema DTO Terkait**: `PaymentStatusEnum` dari [`common.schema.ts`](../references/frontend-dto-schemas.md#a-commonschemats-locked) (tanpa circular import), serta `PaymentChannelEnum`, `CreatePaymentRequestSchema`, `PaymentInstructionResponseSchema`, **`PaymentStatusResponseSchema`** pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#g-paymentschemats-locked--status-polling--midtrans-webhook).
- **Desain `.figcraft`**: `M10–M10c`, `M11–M11c`, `E1` (Hold Expired), `E2` (Payment Failed), `CheckoutPaymentSummaryCard`.
- **Decision Gate `DG-2` [Locked by Owner]**: Durasi hold dikunci ke **15 menit** (PRD/ADR-0002). Copy pada layar error **`E1` (Hold Expired)** wajib menyatakan batas hold **15 menit** (diambil dari `constants.ts`, menggantikan copy 10 menit di mockup).

## Spesifikasi Teknis Detail

1. State 1 — **Select Method (`M10–M10c`)**:
   - `CountdownBanner` sisa waktu hold di bagian atas.
   - Accordion 3 grup: **Virtual Account** (`BCA`, `BNI`, `BRI`, `Mandiri`, `Permata`, `CIMB`), **E-Wallet & QRIS** (`GoPay`, `ShopeePay`, `QRIS`), **PayLater** (`Akulaku`, `Kredivo`).
   - `CheckoutPaymentSummaryCard`: rincian cabang, jadwal, meja, subtotal/deposit, diskon voucher, total bayar.
   - Klik "Bayar Sekarang" → `POST /api/v1/payments`.
2. State 2 — **Active Instruction (`M11–M11c`)**:
   - **VA**: tampilkan nomor VA (`font-mono`), tombol "Salin Nomor VA" (feedback `Tersalin ✓`), cara bayar.
   - **QRIS / E-Wallet**: render QR via `qrcode.react` (`QRCodeCanvas`) + tombol "Simpan QR (PNG)" + tombol "Buka Aplikasi" bila `deeplink_url` tersedia.
   - **PayLater**: info nominal & tombol "Lanjutkan ke Akulaku/Kredivo".
   - Polling `GET /api/v1/payments/{id}/status` (divalidasi dengan `PaymentStatusResponseSchema`) tiap `5_000ms` + tombol manual **"Saya Sudah Bayar / Cek Status"**.
3. State Transisi:
   - `status === 'paid'` → bersihkan `useBookingCartStore` dan tampilkan `M12` (Payment Confirmed).
   - Timer habis atau `status === 'expired'` → tampilkan `ErrorState` `E1` (Hold Expired, copy konsisten 15 menit sesuai `DG-2` Locked, CTA kembali ke Floor Map).
   - `status === 'cancelled' | 'failed'` → tampilkan `ErrorState` `E2` (Payment Failed, CTA "Coba Metode Lain").

## Acceptance Criteria

- [ ] Copy VA dan download PNG QRIS berfungsi di browser modern.
- [ ] Polling otomatis berhenti saat status `paid`/`expired`/`failed` atau komponen unmount.
- [ ] Pada mode `VITE_USE_MOCK=true`, tersedia tombol simulasi dev ("Simulasikan Bayar Sukses" / "Simulasikan Gagal") untuk memudahkan QA.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/payment/__tests__/payment-checkout.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `payment-checkout.test.tsx` dan `npm run verify` lulus.
