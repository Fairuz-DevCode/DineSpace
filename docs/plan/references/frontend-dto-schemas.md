# Referensi Arsitektur Frontend, Design Tokens & Skema DTO (Zod + OpenAPI) — Dine Space (DineBook)

> **Status Dokumen**: **Locked (Kontrak API Final `/api/v1/*` & 6/6 Decision Gates `DG-1`–`DG-6` Terkunci)**
> **Sumber Desain & Verifikasi**: `.figcraft/dinebook.figcraft` (37 MB ZIP archive · `document.json` 41.242 node · 7 halaman · 219 FigCraft Variables · 786 layar responsif Light & Warm Espresso Dark · 4.780 interaksi prototipe), diverifikasi silang dengan `docs/result/design/phase-1..7.md`, [`docs/PRD.md`](../../PRD.md) (termasuk [Glossary](../../PRD.md#6-domain-glossary) & [ADR-0001–0005](../../PRD.md#7-architecture-decision-records)), serta kode aktual di `frontend/`, `backend/`, `shared/`, dan `scripts/`.
>
> **Indeks & Referensi Terkait**: [Master Plan (`docs/plan/README.md`)](../README.md) · [Kontrak Backend (`docs/plan/backend/README.md`)](../backend/README.md)

---

## 1. Ringkasan `.figcraft` (`dinebook.figcraft`)

### 1.1 Inventaris 7 Halaman Desain

| Halaman | Nama di `.figcraft` | Ringkasan Isi |
| :--- | :--- | :--- |
| `01` | `01 - Foundations` | 10 board (8 Light + 2 Warm Espresso Dark), 219 variables dalam 4 koleksi (`Brand`, `Alias`, `Mapped [light/dark]`, `Responsive [1440/768/390]`). |
| `02` | `02 - Atoms` | 23 Light masters (67 varian) + 1 Dark board: Button, IconButton, FAB, Input, SearchInput, NumberStepper, SelectTrigger, Textarea, Radio, Switch, OTPDigitBox, TimeSlotChip, FilterChip, TabTrigger, StatusBadge (7 status), 2DTableNode (6 varian), Avatar, Price, Divider, Spinner, Skeleton, ImageAspectFrame, Logo. |
| `03` | `03 - Molecules` | 26 Light masters + 1 Dark board: FormFieldGroup, PhoneNumberInputGroup (`+62`), SearchBarPill, PromoCodeInput, FileUploadDropzone, TopNavMobile, SegmentedTabSwitcher, FilterChipBar, VisualCategoryBar, StickyBottomSummaryBar, KPISummaryCard, MenuPreorderCard, BookingListCard, VoucherCard, MenuStockToggleRow, AlertInlineBanner, CountdownBanner, EmptyStateBlock, SelectionOptionCard, QuantityLineItem, Skeleton rows/cards. |
| `04` | `04 - Organisms` | 12 Light + 4 Dark masters: DesktopLeftSidebar (`240px`), FloatingBottomNav (`358×58` mobile / `480×58` tablet), HeroBranchAutoCarousel (3 cabang), Interactive2DFloorMap, PreorderCartSplitLayout, CheckoutPaymentSummaryCard, DigitalReceiptTicketCard, KPIOverviewGrid, AnalyticsChartCard, MenuItemEditor (2-col), ModalDialog, CompactCalendarDatePickerOverlay, QRCheckinScannerCard. |
| `05` | `05 - Mobile (390px)` | 264 layar (134 Light + 130 Dark), margin `16px` (`358px` usable), Floating Bottom Nav. |
| `06` | `06 - Tablet (768px)` | 264 layar (132 Light + 132 Dark), margin `40px` (`688px` usable), 2-col grids & 2-col admin forms, Floating Bottom Nav `480×58`. |
| `07` | `07 - Laptop (1440px)` | 258 layar (129 Light + 129 Dark), Persistent Left Sidebar `240px` + `1200px` main area (`1072px` Tier-A full grid / `880px` Tier-B focal width). |

### 1.2 Design Tokens & Styling (Light vs Warm Espresso Dark)

- **Tipografi**: Font utama **`Satoshi`** (`400`, `500`, `600`, `700`), fallback `Inter` / `ui-sans-serif`, dan `ui-monospace` untuk kode booking (`DB-2026-8412`) & nomor VA. Skala responsif `H1` (`32/28/24px`) hingga `H6` (`14/13/12px`) dan `Paragraph lg/md/sm/xsm`.
- **Warna Semantik Utama**:
  - **Page Canvas**: Light `#FAF8F5` · Dark `#12100E`
  - **Surface Card / Nav / Input**: Light `#FFFFFF` / `#FFFFFF` / `#F5F5F7` · Dark `#231F1D` / `#262220` / `#2A2523`
  - **Border / Strong Border**: Light `#EDE4D8` / `#DDD5CC` · Dark `#332E2B` / `#4A3F38`
  - **Text Primary / Secondary / Muted**: Light `#1C1917` / `#6B625B` / `#8A7B70` · Dark `#FAF8F5` / `#A8A29E` / `#8A7B70`
  - **Primary Brand (Warm Amber)**: Light `#C87A2B` (hover `#A6621E`, fg `#FFFFFF`) · Dark `#E09142` (hover `#C87A2B`, fg `#12100E`)
  - **Warm Accent Tint / Espresso Hero / Warning Tint**: `#FEF3E8` (Dark `#3B2618`) · Espresso `#2C1E16` (Admin Revenue Hero `A1`) · Hold Banner `#FEF3C7` (Dark `#2F2114`)
  - **Status Palette**: Success `#16A34A` (Dark `#22C55E`), Warning `#D97706`, Error/Destructive `#DC2626`, Info `#2563EB` (Dark `#5182EF`).
- **Radius, Elevation & Motion**: Radius `6/8/12/16/24/9999px`; Shadow warm-tinted `rgba(28, 25, 23, 0.08 / 0.12 / 0.18)`; Motion `150ms` snappy (`cubic-bezier(0.2,0,0,1)`), `200ms` default (`0.3,0,0,1`), `300ms` modal/drawer (`0.22,1,0.36,1`).

### 1.3 Peta Fitur & Alur Pengguna (Client vs Admin — Terisolasi Ketat)

1. **Client Flow (`M0–M18f`, `E1–E7`, `S1–S6`)**:
   - **Discovery & Menu (`M0–M3f`)**: Splash (`M0`) → Landing & Hero Carousel 3 cabang (`Senopati`, `Kemang`, `PIK 2`) + quick area selector (`M1`, `M1c–M1f`) + Signature Menu → Full Menu Catalog + search + 5 kategori (`Wagyu`, `Seafood`, `Dessert`, `Drinks`, `Snack`) + status `Sold Out` (`M2–M2f`) → Menu Item Detail (`M3–M3f`: rating, prep time, kcal, deskripsi, alergen, badge Halal/Vegetarian, catatan khusus per item, qty stepper).
   - **Pre-order Cart, Voucher & Notes (`M4–M4c`)**: Keranjang pre-order (`M4`: item qty stepper, ringkasan subtotal, diskon promo, status `Table Deposit Waived ✓`, total, `+` FAB) → Pilih/input kode voucher (`M4b`: `DINE15`, `WEEKEND50`, `WELCOME10`) → Kitchen & Dietary Notes (`M4c`: quick chips `Halal Only`, `No Garlic`, `Less Spicy`, `Birthday`, `Nut Allergy`, `Baby Chair` + textarea 250 karakter).
   - **Interactive 2D Floor Map & Deposit (`M5–M6`)**: Pilih area (`Indoor`, `Outdoor`, `VIP`), tanggal (`M5f` Calendar), time slot 30-menit/durasi 2 jam (`18:00–20:00`, `18:30–20:30`, `19:00–21:00`), pilih node meja SVG (`T1–T4`, `O1/O3`, `V1`) atau dropdown (`M5e`) → Jika tanpa pre-order masuk ke `M6` (Table Deposit `Rp 50.000` dengan upsell pre-order untuk waive deposit).
   - **Auth Customer (`M7–M9`)**: Login (`M7`: Email/WhatsApp + Password), Sign Up (`M7b`: Full Name, WhatsApp, Email, Password), Reset Password (`M7c`), Verifikasi 6-digit OTP (`M8`), Create New Password (`M9`). *(Catatan: sesuai PRD ADR-0003, guest booking tetap bisa tanpa login; login opsional untuk riwayat & preferensi).*
   - **Midtrans Checkout & E-Ticket (`M10–M13`)**: Pilih metode (`M10–M10c`: 6 Bank VA, E-Wallet/QRIS GoPay/ShopeePay/QRIS, PayLater Akulaku/Kredivo) → Instruksi bayar aktif + countdown hold (`M11–M11c`: copy VA, save QRIS, open app PayLater, tombol verifikasi status) → Konfirmasi Bayar (`M12`) → Guest Lookup & E-Ticket QR (`M13`).
   - **Self-Service Booking Management (`M14–M17`)**: Riwayat Booking + tab `All/Upcoming/Completed/Cancelled` + empty state (`M14–M14e`) → Detail E-Ticket (`M15`, menampilkan limit reschedule `1/1 used`) → Cancel & Refund preview (`M15b`: hitung penalti `< 24h` 50% vs `≥ 24h` 100% refund + alasan batal) → Reschedule Floor Map (`M16–M16g`) → Konfirmasi Reschedule (`M17`).
   - **Profile & Account (`M18–M18f`)**: Profil + Dark Mode toggle (`M18`), Edit Profile (`M18b`), Upload/Remove Foto (`M18b2`), Vouchers (`M18c`), Dietary Preferences (`M18d`), Help & Branches (`M18e`), Policy (`M18f`).
   - **Client Error & Skeleton (`E1–E7`, `S1–S6`)**: Hold expired, payment failed, fully booked, empty search, empty cart, booking not found, offline/API error, serta 6 skeleton parity.

2. **Admin / Staff Flow (`A0–A18`, `AE1–AE5`, `AS1–AS8`)**:
   - **Auth Staff (`A0`)**: Staff Portal Login (`Email`, `Password`).
   - **Dashboard Analytics (`A1`)**: Hero Total Revenue card (`#2C1E16`) + filter Month/Week, breakdown Pre-order vs Deposit, Occupancy %, Daily Revenue bar chart (Mon–Sun), Today's Bookings summary (`Total`, `Seated`, `No-Show`), Top Pre-ordered dishes.
   - **Bookings Management (`A2–A4`)**: Pencarian kode/nama + 6 tab status (`All`, `Upcoming`, `Seated`, `Completed`, `No-Show`, `Cancelled`) + `+` FAB Walk-in → Detail Upcoming (`A3`: `Mark as Seated`, `Mark No-Show / Cancel & Refund`) → Detail Seated (`A4`: `Mark as Completed`).
   - **Walk-in Reservation Wizard (`A5–A11`)**: Pilih tipe (`A5`: Table Deposit vs Pre-order Menu) → Pilih Menu & Cart & Voucher (`A6`, `A7`, `A7b`) → Input Guest Name, Party Size, Date, Time Slot, 2D Floor Map (`A8–A8c` + overlays) → Pembayaran Midtrans (`A9–A11`).
   - **QR Ticket Check-In Scanner (`A12`, `AE1`)**: Kamera scanner QR E-Ticket + fallback input kode manual (`DB-2026-8412`) → validasi check-in langsung ke `A3/A4` atau error `AE1` (`Ticket Already Used`).
   - **Menu & Stock Manager (`A13–A15`)**: Daftar menu + filter kategori + switch toggle stock (`Available` / `Sold Out`) → Edit Menu (`A14`, upload foto `A14b`) / Add Menu (`A15`: foto 1:1, nama, kategori, harga, prep time, kalori, deskripsi, alergen, Halal switch).
   - **Staff Profile & Voucher Control (`A16–A18`)**: Profil staf (cabang, shift aktif, Dark Mode, foto `A16b`) → Voucher Manager (`A17`: list + active toggle) → Create/Edit Voucher (`A18`: code, discount type `%`/`Rp`, value, applies to, target guest, min spend, max discount, valid until, quota, active status).
   - **Admin Error & Skeleton (`AE1–AE5`, `AS1–AS8`)**: Invalid QR, empty bookings, walk-in payment failed, server error, session expired, plus 8 skeleton screens.

---

## 2. Struktur Proyek & Stack Frontend Aktual

### 2.1 Peta Monorepo Aktual

```text
Dine Space/
├── .figcraft/dinebook.figcraft     # Source of truth desain UI/UX
├── backend/                        # Laravel 13 (PHP 8.3) Modular Monolith
│   ├── app/DTOs/Generated/         # PHP readonly DTO hasil generate dari shared/openapi.json
│   └── app/Modules/                # Saat ini ada: Auth, Core, Permission, Role, User
├── frontend/                       # React 19 + Vite 8 + TS 6 + Tailwind v4
│   ├── public/images/              # Aset siap pakai: branches/*.webp (3) & menu/*.webp (6)
│   ├── scripts/generate-openapi.ts # Generator Zod -> shared/openapi.json
│   └── src/
│       ├── assets/images/          # floor-plan/{indoor,outdoor,vip}.webp + qr-placeholder.webp
│       ├── components/ui/          # Baru ada 3 primitif: button.tsx, card.tsx, input.tsx
│       ├── lib/                    # api-client.ts (USE_MOCK support), utils.ts (cn)
│       ├── routes/                 # TanStack Router file-based (__root, index, about, features)
│       └── schemas/                # Baru ada 1 file placeholder: reservation.schema.ts
├── shared/openapi.json             # Kontrak OpenAPI 3.0.3 (sinkronisasi FE <-> BE)
├── scripts/generate-php-dto.mjs    # Generator shared/openapi.json -> backend/app/DTOs/Generated/
└── Makefile                        # `make dev`, `make generate-dto`, `make test`, dll.
```

### 2.2 Tech Stack Frontend Aktual (`frontend/package.json`)

| Kategori | Library / Tool Terpasang | Status & Catatan Penting |
| :--- | :--- | :--- |
| **Core & Build** | React `19.3.1`, Vite `8.3.2`, TypeScript `~6.0.3` (`strict: true`, `noUnusedLocals`) | Aktif, path alias `@/*` → `./src/*`, Vite proxy `/api` → `http://localhost:8000`. |
| **Styling & UI** | Tailwind CSS `4.3.3` (`@tailwindcss/vite`), `@base-ui/react ^1.9.0`, `cva`, `clsx`, `tailwind-merge`, `lucide-react ^1.59.0` | Menggunakan pola Shadcn New York + Base UI `useRender`/`mergeProps` (bukan Radix `asChild`). `src/index.css` masih memakai warna starter (`#c96442`), belum token `.figcraft` (`#C87A2B`/`#E09142`). |
| **Routing** | `@tanstack/react-router ^1.170.45`, `@tanstack/router-plugin`, devtools | File-based routing (`src/routes/`) dengan `autoCodeSplitting: true`. |
| **Server State** | `@tanstack/react-query ^5.104.5` | Terpasang di `package.json`, **belum di-wire** `QueryClientProvider` di `src/main.tsx`. |
| **Client State** | `zustand ^5.1.0` | Terpasang di `package.json`, belum ada store di `src/stores/`. |
| **Validation & DTO** | `zod ^4.6.7`, `@asteasolutions/zod-to-openapi ^9.3.0` | Pipeline `Zod → shared/openapi.json → PHP DTO` sudah berjalan (`make generate-dto`). |
| **Form Library** | *(Belum terpasang — ditambahkan di `FE-0.1`)* | PRD merekomendasikan `react-hook-form` + `@hookform/resolvers` untuk seluruh form tervalidasi Zod. |
| **QR & Scanner** | `qrcode.react ^4.2.0`, `@yudiel/react-qr-scanner ^2.6.0` | Sudah terpasang, siap untuk E-Ticket (`M13/M15`) & Staff Check-in (`A12`). |
| **Testing & QA** | `vitest ^5.0.5`, `@testing-library/react`, `user-event`, `jsdom`, ESLint 10, Prettier | Script `npm run verify` menjalankan `lint + typecheck + format:check + test + build`. |

### 2.3 Konvensi Struktur Folder Frontend yang Disarankan

Menggabungkan boilerplate aktual (`src/routes/`, `src/schemas/`, `src/components/ui/`, `src/lib/`) dengan arsitektur feature-based dari PRD:

```text
frontend/src/
├── components/
│   ├── ui/               # Atom & primitif Base UI (button, input, card, badge, switch, dialog, sheet, tabs, select, skeleton, stepper, otp-input, textarea)
│   ├── layout/           # AppShellClient, AppShellAdmin, FloatingBottomNav, DesktopSidebar, SubPageHeader
│   └── feedback/         # EmptyState, ErrorState (E1–E7, AE1–AE5), CountdownBanner, AlertBanner
├── features/
│   ├── auth/             # api/, hooks/, components/ (Client M7–M9 & Staff A0)
│   ├── catalog/          # api/, hooks/, components/ (M1 Hero/Branches, M2 Menu, M3 Detail)
│   ├── cart/             # api/, hooks/, components/ (M4 Cart, M4b Vouchers, M4c Notes)
│   ├── floor-plan/       # api/, hooks/, components/ (M5/M16/A8 Interactive SVG Floor Map + Date/Slot Picker)
│   ├── payment/          # api/, hooks/, components/ (M6 Deposit, M10–M12 Midtrans, A9–A11)
│   ├── reservations/     # api/, hooks/, components/ (M13 Lookup/E-Ticket, M14–M17 History/Cancel/Reschedule)
│   ├── profile/          # api/, hooks/, components/ (M18–M18f Client Profile & Dietary)
│   └── admin/            # dashboard/ (A1), bookings/ (A2–A4), walk-in/ (A5–A11), checkin/ (A12), menu-manager/ (A13–A15), vouchers/ (A17–A18), profile/ (A16)
├── hooks/                # Shared hooks (useCountdown, useBreakpoint, useMediaUpload)
├── lib/                  # api-client.ts (upgrade envelope + Sanctum token + Zod parse), query-client.ts, formatters.ts (IDR, tanggal), constants.ts
├── routes/               # Thin route wrappers TanStack Router (Client & /admin/*)
├── schemas/              # Single Source of Truth DTO (Zod + .openapi()) untuk semua domain
└── stores/               # Zustand stores (useAuthStore, useBookingCartStore, useWalkInStore)
```

---

## 3. Rancangan DTO (Zod + TypeScript + OpenAPI)

### 3.1 Keselarasan Kontrak API & Konvensi Backend Aktual

Seluruh kontrak berikut berstatus **Locked** (100% sinkron dengan [`docs/plan/backend/README.md`](../backend/README.md) dan [`docs/plan/README.md`](../README.md#6-matriks-kontrak-api-final-apiv1-locked)):

1. **Prefix Endpoint**: Seluruh endpoint dikunci pada prefix **`/api/v1/...`** (menggantikan placeholder `/api/reservations` di `generate-openapi.ts`).
2. **Envelope Response (`ApiResponse`) & `snake_case` Penuh**: Seluruh endpoint — termasuk `/auth/login`, `/auth/register`, `/auth/logout`, `/auth/me` — wajib memakai `ApiResponse::success()` / `ApiResponse::paginated()` / `ApiResponse::error()` dengan penamaan payload JSON **`snake_case`** penuh:
   - Sukses: `{ status: 'success', message: string, data: T }` (`POST /auth/logout` mengembalikan `data: null`; `login`/`register` menyertakan `type: 'Bearer'` & `expires_in`; `register` tidak mewajibkan `password_confirmation`; `me` menyertakan `whatsapp_number`, `avatar_url`, `role`, `staff_code`, `assigned_branch_id`, `current_shift`, `membership_tier`).
   - Paginated: `{ status: 'success', message: string, data: T[], meta: PaginationMeta, links: PaginationLinks }` (`links`: `first`, `last`, `prev`, `next` nullable — selaras 100% dengan `ApiResponse::paginated()`).
   - Error: `{ status: 'error', error_code: string, message: string, errors: Record<string, string[]> }` — `errors` **wajib berupa JSON object `{}`** (bukan `[]`; backend cast `[]` → `new \stdClass()`, frontend defensif menormalisasi bila array kosong). `backend/bootstrap/app.php` wajib menangani **401 (`UNAUTHORIZED`)**, **403 (`FORBIDDEN`)**, **404 (`RESOURCE_NOT_FOUND`)**, **422 (`VALIDATION_ERROR`)**, **429 (`RATE_LIMITED`)**, dan **500 (`INTERNAL_ERROR`)** dalam format `ApiErrorSchema`.
3. **Auth OTP 6-Digit & `whatsapp_number` (`DG-3` Locked — Opsi A)**: Kontrak OTP 6-digit penuh (`POST /api/v1/auth/otp/send`, `POST /api/v1/auth/otp/verify`, `POST /api/v1/auth/password/reset-otp`, Redis TTL 5 menit, rate limit ketat) diimplementasikan di balik `OtpDeliveryChannelInterface` (v1 via **Email Mailpit/SMTP**, WhatsApp siap plug-in lewat `.env`), ditambah field `whatsapp_number` & login `identifier` (Email/WA).
4. **Katalog Menu & Status `Sold Out` Per Cabang (Locked) + `DG-5` Locked**: `branch_id` (default `'senopati'`) wajib hadir pada `MenuItem`, `MenuListQuery`, `UpsertMenuItemRequest`, `ToggleMenuStockRequest` (`PATCH /api/v1/admin/menu/{id}/stock`), dan `ValidateVoucherRequest`. Kategori menu diseragamkan ke slug **`'snack'`** & label UI **`Snack`** di Client (`M2`) dan Admin (`A13`); di BE disimpan sebagai `varchar` divalidasi PHP Backed Enum `MenuCategory`.
5. **Keamanan Guest Self-Service, Walk-In, & Midtrans Webhook (Locked)**:
   - `GET /api/v1/reservations/{code}`, `cancel-preview`, `cancel`, dan `reschedule` wajib menyertakan verifikasi `contact` atau `guest_access_token` (short-lived token hasil `POST /api/v1/reservations/lookup` via header `X-Guest-Access-Token` atau query/body).
   - `source: 'walk_in'` wajib ditolak (`403 FORBIDDEN`) untuk non-staff di `POST /api/v1/reservations` (atau dipisah ke `POST /api/v1/admin/bookings`).
   - `POST /api/v1/payments/midtrans/webhook` berjalan tanpa `auth:sanctum`, bebas CSRF, dan wajib memverifikasi `signature_key`.
6. **Upgrade `scripts/generate-php-dto.mjs` & Named Schemas (`DG-6` Locked — Opsi A)**: Bot `Backend` meng-upgrade penuh `scripts/generate-php-dto.mjs` (resolve `$ref` → `*Dto`, `nullable: true` → `?Type`, sorting parameter required sebelum optional, PHPDoc generics Larastan/PHPStan, cleanup stale files). Sebagai pasangan kontraknya, seluruh nested object penting pada 10 skema Zod di bawah ini **wajib menggunakan named schema** (`.openapi('<SchemaName>')`) — antara lain `PaginationMeta`, `PaginationLinks`, `ReservationTable`, `ReservationGuest`, `ReservationPricing`, `RevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, dan `TopPreorderedItem`.
7. **Status Implementasi Backend**:
   - **Sudah ada di BE (`[EXISTING BE]`)**: `GET /api/v1/config` (Feature Flag Level 1 — branch `Fairuz-DevCode/feat-backend-feature-flag`, commit `b1ab6ba`, publik tanpa `auth:sanctum`, `throttle:api`).
   - **Sudah ada di boilerplate BE (perlu alignment envelope & field)**: `Auth` (`/api/v1/auth/login`, `register`, `logout`, `me`), `User`, `Role`, `Permission`, `Core`.
   - **Dibangun di modul Laravel baru (paralel via `VITE_USE_MOCK=true` di FE)**: `Auth` OTP (`DG-3` Opsi A), `Branch`, `Menu`, `FloorPlan`, `Voucher`, `Reservation`, `Payment` (+ Midtrans webhook), `Profile`, `Analytics`.

### 3.2 Lokasi 10 File DTO (`frontend/src/schemas/`)

Semua DTO berbasis **Zod v4 + `@asteasolutions/zod-to-openapi`** ditempatkan di `frontend/src/schemas/` agar otomatis terdaftar ke `shared/openapi.json` via `npm run openapi:generate`:

1. `frontend/src/schemas/common.schema.ts` — Envelope `ApiSuccess`, `ApiError` (`errors: {}`), `PaginationMeta`, `PaginationLinks`, `FeatureFlagsSchema` / `AppConfigDataSchema` / `AppConfigResponseSchema` (`[EXISTING BE]` `GET /api/v1/config`), dan enum bersama lintas domain (`PaymentStatusEnum`, `DietaryTagEnum`) tanpa circular import.
2. `frontend/src/schemas/auth.schema.ts` — Login (Client `identifier` & Staff `email`), Register (tanpa wajib `password_confirmation` + `whatsapp_number`), OTP 6-digit Send/Verify/Reset (`DG-3` Locked Opsi A), `AuthUser`, `AuthSessionResponse`.
3. `frontend/src/schemas/branch.schema.ts` — Info cabang & jam operasional (`M1`, `M18e`, `A1/A16`, `DG-1` Locked).
4. `frontend/src/schemas/menu.schema.ts` — `MenuCategoryEnum` (`'snack'` — `DG-5` Locked), `MenuItem` (per cabang `branch_id`), `MenuListQuery`, `UpsertMenuItemRequest`, `ToggleMenuStockRequest` (`M2–M3f`, `A13–A15`).
5. `frontend/src/schemas/floor-plan.schema.ts` — Area, `TableNode` (`pos_x` `0..718`, `pos_y` `0..300` absolut SVG `viewBox="0 0 718 300"`), `TimeSlotOption`, Availability query, Temporary Hold 15 menit (`M5`, `M16`, `A8`).
6. `frontend/src/schemas/voucher.schema.ts` — `Voucher`, `ValidateVoucherRequest` (dengan `branch_id`), `UpsertVoucherRequest`, `ToggleVoucherActiveRequest` (`M4b`, `M18c`, `A7b`, `A17–A18`).
7. `frontend/src/schemas/reservation.schema.ts` — Named nested schemas (`ReservationTable`, `ReservationGuest`, `ReservationPricing`), status kanonik `'upcoming'`, `CreateReservationRequest` (walk-in guard), `ReservationDetail`, `GuestLookupRequest`/`Response` (`guest_access_token`), Cancel/Reschedule (verifikasi `contact`/`guest_access_token`), AdminStatusUpdate, QRCheckIn (`M4–M6`, `M13–M17`, `A2–A8`, `A12`).
8. `frontend/src/schemas/payment.schema.ts` — `PaymentChannelEnum` (11 kanal), `CreatePaymentRequest`, `PaymentInstructionResponse`, `PaymentStatusResponse` (`GET /payments/{id}/status`), dan `MidtransWebhookPayload` (impor `PaymentStatusEnum` dari `common.schema.ts`, tanpa circular import).
9. `frontend/src/schemas/profile.schema.ts` — `CustomerProfileResponse` (termasuk `birthday` & `avatar_url`), partial `UpdateCustomerProfileRequest` (`PATCH /profile`), `DietaryPreferences` (`DietaryTagEnum` `snake_case`), `MediaUploadPresign` (`M18–M18d`, `A14b`, `A16–A16b`).
10. `frontend/src/schemas/analytics.schema.ts` — `AdminDashboardQuery` (`week_of_month` deterministik 1..5), named nested schemas (`RevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, `TopPreorderedItem`), `AdminDashboardResponse` (`A1`).

### 3.3 Definisi Lengkap 10 Skema DTO (Zod + TypeScript)

#### A. `common.schema.ts` (Locked)

```ts
import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)

// Enum bersama lintas domain (mencegah circular import antara reservation.schema.ts, payment.schema.ts, & profile.schema.ts)
export const PaymentStatusEnum = z.enum([
  'pending',
  'paid',
  'expired',
  'cancelled',
  'refunded',
]).openapi('PaymentStatus')

export const DietaryTagEnum = z.enum([
  'halal',
  'no_garlic',
  'less_spicy',
  'birthday',
  'no_peanuts',
  'baby_chair',
  'vegetarian',
  'gluten_free',
  'dairy_free',
  'no_seafood',
]).openapi('DietaryTag')

export const PaginationMetaSchema = z.object({
  current_page: z.number().int(),
  last_page: z.number().int(),
  per_page: z.number().int(),
  total: z.number().int(),
  from: z.number().int().nullable(),
  to: z.number().int().nullable(),
}).openapi('PaginationMeta')

// 100% selaras dengan ApiResponse::paginated() di backend
export const PaginationLinksSchema = z.object({
  first: z.string().nullable(),
  last: z.string().nullable(),
  prev: z.string().nullable(),
  next: z.string().nullable(),
}).openapi('PaginationLinks')

// BE wajib cast errors kosong [] -> new \stdClass() agar selalu JSON object {}.
// FE defensif menormalisasi array kosong [] -> {} bila terjadi pada respons legacy.
export const ApiErrorSchema = z.object({
  status: z.literal('error'),
  error_code: z.string(),
  message: z.string(),
  errors: z.preprocess(
    (val) => (Array.isArray(val) && val.length === 0 ? {} : val),
    z.record(z.string(), z.array(z.string())).optional().default({}),
  ),
}).openapi('ApiError')

export const createApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    status: z.literal('success'),
    message: z.string().optional(),
    data: dataSchema,
  })

export const createPaginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    status: z.literal('success'),
    message: z.string().optional(),
    data: z.array(itemSchema),
    meta: PaginationMetaSchema,
    links: PaginationLinksSchema,
  })

// [EXISTING BE] GET /api/v1/config (publik, tanpa auth:sanctum, throttle:api)
// Branch `Fairuz-DevCode/feat-backend-feature-flag` (commit `b1ab6ba`)
export const FeatureFlagsSchema = z.object({
  whatsapp_otp: z.boolean(),
  waitlist: z.boolean(),
  shift_crud: z.boolean(),
  table_coordinate_crud: z.boolean(),
}).openapi('FeatureFlags')

export const AppConfigDataSchema = z.object({
  features: FeatureFlagsSchema,
}).openapi('AppConfigData')

export const AppConfigResponseSchema = createApiResponseSchema(AppConfigDataSchema).openapi('AppConfigResponse')

export type PaymentStatus = z.infer<typeof PaymentStatusEnum>
export type DietaryTag = z.infer<typeof DietaryTagEnum>
export type PaginationMeta = z.infer<typeof PaginationMetaSchema>
export type PaginationLinks = z.infer<typeof PaginationLinksSchema>
export type ApiError = z.infer<typeof ApiErrorSchema>
export type FeatureFlags = z.infer<typeof FeatureFlagsSchema>
export type AppConfigData = z.infer<typeof AppConfigDataSchema>
export type AppConfigResponse = z.infer<typeof AppConfigResponseSchema>
```

#### B. `auth.schema.ts` (Locked — `DG-3` Opsi A)

```ts
// Seluruh endpoint /api/v1/auth/* wajib memakai ApiResponse::success() dengan snake_case penuh:
// - POST /api/v1/auth/logout -> { status: 'success', message, data: null }
// - POST /api/v1/auth/login & /register -> AuthSessionResponse (type: 'Bearer', expires_in, user)
// - POST /api/v1/auth/register tidak mewajibkan password_confirmation
// - GET  /api/v1/auth/me -> AuthUser lengkap

export const StaffLoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
}).openapi('StaffLoginRequest')

export const CustomerLoginRequestSchema = z.object({
  identifier: z.string().min(3), // Email atau nomor WhatsApp (+62...)
  password: z.string().min(8),
}).openapi('CustomerLoginRequest')

export const CustomerRegisterRequestSchema = z.object({
  name: z.string().min(2).max(100),
  whatsapp_number: z.string().regex(/^\+?[0-9]{9,15}$/),
  email: z.string().email(),
  password: z.string().min(8),
}).openapi('CustomerRegisterRequest')

// [LOCKED DG-3 Opsi A] Kontrak OTP 6-digit penuh di balik OtpDeliveryChannelInterface
// (Redis TTL 5 menit, rate limit ketat; v1 via Email Mailpit/SMTP, WhatsApp plug-in via .env)
export const SendOtpRequestSchema = z.object({
  identifier: z.string().min(3),
  purpose: z.enum(['reset_password', 'verify_phone']),
}).openapi('SendOtpRequest')

export const SendOtpResponseSchema = z.object({
  delivery_channel: z.enum(['email', 'whatsapp']),
  ttl_seconds: z.number().int().positive().default(300),
  resend_after_seconds: z.number().int().nonnegative().default(45),
}).openapi('SendOtpResponse')

export const VerifyOtpRequestSchema = z.object({
  identifier: z.string().min(3),
  otp_code: z.string().length(6).regex(/^\d{6}$/),
  purpose: z.enum(['reset_password', 'verify_phone']),
}).openapi('VerifyOtpRequest')

export const VerifyOtpResponseSchema = z.object({
  verified: z.boolean(),
  reset_token: z.string().nullable().optional(),
}).openapi('VerifyOtpResponse')

export const ResetPasswordWithOtpRequestSchema = z.object({
  reset_token: z.string().min(1),
  password: z.string().min(8),
  password_confirmation: z.string().min(8),
}).refine((d) => d.password === d.password_confirmation, {
  message: 'Passwords do not match',
  path: ['password_confirmation'],
}).openapi('ResetPasswordWithOtpRequest')

export const AuthUserSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  email: z.string().email(),
  whatsapp_number: z.string().nullable().optional(),
  avatar_url: z.string().url().nullable().optional(),
  role: z.enum(['customer', 'host', 'staff', 'admin']).default('customer'),
  staff_code: z.string().nullable().optional(),        // contoh: "STF-014" (A16)
  assigned_branch_id: z.string().nullable().optional(), // contoh: "senopati" (A16)
  current_shift: z.string().nullable().optional(),      // contoh: "Dinner · 17–23" (A16)
  membership_tier: z.string().nullable().optional(),    // contoh: "Gold Member" (M18)
  email_verified_at: z.string().datetime().nullable().optional(),
}).openapi('AuthUser')

export const AuthSessionResponseSchema = z.object({
  token: z.string(),
  type: z.literal('Bearer').default('Bearer'),
  expires_in: z.number().int().nullable().optional(),
  user: AuthUserSchema,
}).openapi('AuthSessionResponse')
```

#### C. `branch.schema.ts` & `menu.schema.ts` (Locked — `DG-1`, `DG-5`, Per Cabang)

```ts
// branch.schema.ts
export const BranchSchema = z.object({
  id: z.string(), // 'senopati' | 'kemang' | 'pik2' (default 'senopati' — DG-1 Locked)
  name: z.string(),
  tagline: z.string(),
  address: z.string(),
  city: z.string(),
  rating: z.number().min(0).max(5),
  open_hours: z.string(),      // "11:00–23:00"
  closing_label: z.string(),   // "Open until 23:00"
  whatsapp_concierge: z.string(),
  hero_image_url: z.string(),
}).openapi('Branch')

// menu.schema.ts
// [LOCKED DG-5] Slug 'snack' & label UI "Snack" seragam di Client (M2) dan Admin (A13);
// di backend disimpan sebagai kolom varchar dan divalidasi PHP Backed Enum MenuCategory.
export const MenuCategoryEnum = z.enum([
  'wagyu',
  'seafood',
  'dessert',
  'drinks',
  'snack',
]).openapi('MenuCategory')

export const MenuItemSchema = z.object({
  id: z.string().uuid(),
  branch_id: z.string().default('senopati'),     // Locked — Katalog & Sold Out per cabang
  name: z.string().min(2).max(120),
  slug: z.string(),
  category: MenuCategoryEnum,
  description: z.string(),
  short_description: z.string().optional(),
  price: z.number().int().nonnegative(),         // dalam Rupiah integer (mis. 185000)
  discount_price: z.number().int().nonnegative().nullable().optional(),
  image_url: z.string().nullable(),
  rating: z.number().min(0).max(5).nullable().optional(),
  review_count: z.number().int().nonnegative().default(0),
  badge_label: z.string().nullable().optional(), // "Chef's Pick", "Signature"
  prep_time_label: z.string(),                   // "15–20 min"
  calories_kcal: z.number().int().nonnegative().nullable().optional(),
  allergens: z.array(z.string()),                // ["Egg", "Soy", "Beef"]
  is_halal: z.boolean().default(true),
  is_vegetarian: z.boolean().default(false),
  is_available: z.boolean().default(true),       // false => "Sold Out" untuk branch_id ini
  is_signature: z.boolean().default(false),
}).openapi('MenuItem')

export const MenuListQuerySchema = z.object({
  branch_id: z.string().default('senopati').optional(),
  search: z.string().optional(),
  category: MenuCategoryEnum.optional(),
  only_available: z.boolean().optional(),
  is_signature: z.boolean().optional(),
}).openapi('MenuListQuery')

// Dipakai oleh POST /api/v1/admin/menu dan PUT /api/v1/admin/menu/{id}
export const UpsertMenuItemRequestSchema = z.object({
  branch_id: z.string().default('senopati'),
  name: z.string().min(2).max(120),
  category: MenuCategoryEnum,
  price: z.number().int().min(1000),
  prep_time_label: z.string().min(1),
  calories_kcal: z.number().int().nonnegative().nullable().optional(),
  description: z.string().min(5).max(500),
  allergens: z.array(z.string()).default([]),
  is_halal: z.boolean().default(true),
  is_vegetarian: z.boolean().default(false),
  is_available: z.boolean().default(true),
  image_url: z.string().nullable().optional(),
}).openapi('UpsertMenuItemRequest')

// Dipakai oleh PATCH /api/v1/admin/menu/{id}/stock
export const ToggleMenuStockRequestSchema = z.object({
  branch_id: z.string().default('senopati'),
  is_available: z.boolean(),
}).openapi('ToggleMenuStockRequest')
```

#### D. `floor-plan.schema.ts` (Locked — `DG-2`, SVG `718×300`)

```ts
export const DiningAreaEnum = z.enum(['indoor', 'outdoor', 'vip']).openapi('DiningArea')
export const TableShapeEnum = z.enum(['round', 'square', 'rectangle']).openapi('TableShape')
export const TableStatusEnum = z.enum(['available', 'reserved', 'occupied', 'held']).openapi('TableStatus')

export const AreaSummarySchema = z.object({
  id: z.string(),
  code: DiningAreaEnum,
  name: z.string(),            // "Indoor Dining", "Outdoor Terrace", "VIP Lounge"
  floor_image_url: z.string().nullable().optional(),
  min_seats: z.number().int(),
  max_seats: z.number().int(),
  available_tables_count: z.number().int().nonnegative(),
}).openapi('AreaSummary')

export const TableNodeSchema = z.object({
  id: z.string().uuid(),
  code: z.string(),            // "T1", "T2", "O3", "V1"
  area: DiningAreaEnum,
  area_label: z.string(),      // "Indoor", "Outdoor Patio", "VIP Lounge"
  capacity: z.number().int().min(1).max(20),
  shape: TableShapeEnum,
  pos_x: z.number().min(0).max(718), // Dikunci: koordinat absolut SVG viewBox="0 0 718 300"
  pos_y: z.number().min(0).max(300), // Dikunci: koordinat absolut SVG viewBox="0 0 718 300"
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  status: TableStatusEnum,
  held_until: z.string().datetime().nullable().optional(),
}).openapi('TableNode')

export const TimeSlotOptionSchema = z.object({
  start_time: z.string().regex(/^\d{2}:\d{2}$/), // "19:00"
  end_time: z.string().regex(/^\d{2}:\d{2}$/),   // "21:00" (default +2 jam)
  label: z.string(),                             // "19:00–21:00"
  is_available: z.boolean(),
  available_count: z.number().int().nonnegative(),
}).openapi('TimeSlotOption')

export const FloorAvailabilityQuerySchema = z.object({
  branch_id: z.string().default('senopati').optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  area: DiningAreaEnum.optional(),
  party_size: z.number().int().min(1).max(20).optional(),
}).openapi('FloorAvailabilityQuery')

export const FloorAvailabilityResponseSchema = z.object({
  date: z.string(),
  time_slot: TimeSlotOptionSchema,
  areas: z.array(AreaSummarySchema),
  tables: z.array(TableNodeSchema),
  available_slots: z.array(TimeSlotOptionSchema),
}).openapi('FloorAvailabilityResponse')

export const CreateTableHoldRequestSchema = z.object({
  branch_id: z.string().default('senopati').optional(),
  table_id: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  party_size: z.number().int().min(1).max(20),
}).openapi('CreateTableHoldRequest')

export const TableHoldResponseSchema = z.object({
  hold_id: z.string().uuid(),
  table_id: z.string().uuid(),
  expires_at: z.string().datetime(), // 15 menit (Locked by Owner — DG-2 / ADR-0002)
}).openapi('TableHoldResponse')
```

#### E. `voucher.schema.ts` (Locked — Per Cabang)

```ts
export const VoucherDiscountTypeEnum = z.enum(['percentage', 'fixed']).openapi('VoucherDiscountType')
export const VoucherAppliesToEnum = z.enum(['preorder_menu', 'table_deposit', 'all_bookings']).openapi('VoucherAppliesTo')
export const VoucherTargetGuestEnum = z.enum(['all', 'new_guests', 'returning_vip']).openapi('VoucherTargetGuest')

export const VoucherSchema = z.object({
  id: z.string().uuid(),
  code: z.string().min(3).max(32).toUpperCase(), // "DINE15", "WEEKEND50", "WELCOME10"
  title: z.string(),                             // "15% Off Pre-Order"
  description: z.string(),
  discount_type: VoucherDiscountTypeEnum,
  discount_value: z.number().positive(),
  applies_to: VoucherAppliesToEnum,
  target_guest: VoucherTargetGuestEnum,
  min_spend: z.number().int().nonnegative(),
  max_discount: z.number().int().nonnegative().nullable(),
  valid_until: z.string().datetime().nullable(), // null => "No Expiry"
  usage_quota: z.number().int().positive().nullable(),
  used_count: z.number().int().nonnegative().default(0),
  is_active: z.boolean().default(true),
}).openapi('Voucher')

// Dipakai oleh POST /api/v1/vouchers/validate (menyertakan branch_id)
export const ValidateVoucherRequestSchema = z.object({
  branch_id: z.string().default('senopati'),
  code: z.string().min(1),
  subtotal: z.number().int().nonnegative(),
  booking_type: z.enum(['table_deposit', 'preorder_menu']),
}).openapi('ValidateVoucherRequest')

export const ValidateVoucherResponseSchema = z.object({
  valid: z.boolean(),
  voucher: VoucherSchema.nullable(),
  discount_amount: z.number().int().nonnegative(),
  reason: z.string().nullable().optional(),
}).openapi('ValidateVoucherResponse')

// Dipakai oleh POST /api/v1/admin/vouchers dan PUT /api/v1/admin/vouchers/{id}
export const UpsertVoucherRequestSchema = VoucherSchema.omit({
  id: true,
  used_count: true,
}).openapi('UpsertVoucherRequest')

// Dipakai oleh PATCH /api/v1/admin/vouchers/{id}/toggle
export const ToggleVoucherActiveRequestSchema = z.object({
  is_active: z.boolean(),
}).openapi('ToggleVoucherActiveRequest')
```

#### F. `reservation.schema.ts` (Locked — Named Schemas, `upcoming`, Guest & Walk-In Security)

```ts
import { DietaryTagEnum, PaymentStatusEnum } from './common.schema'
import { DiningAreaEnum } from './floor-plan.schema'

// Status kanonik dikunci seragam di DB, BE, dan FE (gunakan 'upcoming', bukan 'confirmed')
export const ReservationStatusEnum = z.enum([
  'pending_payment',
  'upcoming',
  'seated',
  'completed',
  'no_show',
  'cancelled',
  'expired',
]).openapi('ReservationStatus')

export const BookingTypeEnum = z.enum(['table_deposit', 'preorder_menu']).openapi('BookingType')

// Named nested schemas wajib sesuai DG-6 (Locked — Opsi A) agar generate-php-dto.mjs
// menghasilkan ReservationTableDto, ReservationGuestDto, & ReservationPricingDto.
export const ReservationTableSchema = z.object({
  id: z.string().uuid(),
  code: z.string(),                // "T2"
  area: DiningAreaEnum,
  area_label: z.string(),          // "Indoor"
  capacity: z.number().int(),
}).openapi('ReservationTable')

export const ReservationGuestSchema = z.object({
  name: z.string(),
  email: z.string().nullable().optional(),
  whatsapp: z.string(),
}).openapi('ReservationGuest')

export const ReservationPricingSchema = z.object({
  subtotal: z.number().int().nonnegative(),
  deposit_amount: z.number().int().nonnegative(),
  deposit_waived: z.boolean(),
  voucher_code: z.string().nullable(),
  discount_amount: z.number().int().nonnegative(),
  total_amount: z.number().int().nonnegative(),
  refunded_amount: z.number().int().nonnegative().default(0),
}).openapi('ReservationPricing')

export const PreorderLineItemInputSchema = z.object({
  menu_item_id: z.string().uuid(),
  quantity: z.number().int().min(1).max(50),
  item_note: z.string().max(150).optional(),
}).openapi('PreorderLineItemInput')

export const PreorderLineItemSchema = z.object({
  menu_item_id: z.string().uuid(),
  name: z.string(),
  image_url: z.string().nullable().optional(),
  unit_price: z.number().int().nonnegative(),
  quantity: z.number().int().min(1),
  subtotal: z.number().int().nonnegative(),
  item_note: z.string().nullable().optional(),
}).openapi('PreorderLineItem')

// Keamanan Walk-in: source: 'walk_in' WAJIB ditolak (403 FORBIDDEN) untuk non-staff di
// POST /api/v1/reservations (atau dipisah ke POST /api/v1/admin/bookings khusus staf).
export const CreateReservationRequestSchema = z.object({
  branch_id: z.string().default('senopati'),
  hold_id: z.string().uuid().optional(),
  table_id: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  party_size: z.number().int().min(1).max(20),
  booking_type: BookingTypeEnum,
  guest_name: z.string().min(2).max(100),
  guest_email: z.string().email().optional(),
  guest_whatsapp: z.string().min(8).max(20),
  dietary_tags: z.array(DietaryTagEnum).default([]),
  kitchen_notes: z.string().max(250).optional(),
  preorder_items: z.array(PreorderLineItemInputSchema).default([]),
  voucher_code: z.string().nullable().optional(),
  source: z.enum(['online', 'walk_in']).default('online'),
}).openapi('CreateReservationRequest')

export const ReservationDetailSchema = z.object({
  id: z.string().uuid(),
  booking_code: z.string(),          // "DB-2026-8412"
  branch_id: z.string(),
  branch_name: z.string(),           // "DineBook Senopati"
  status: ReservationStatusEnum,
  payment_status: PaymentStatusEnum,
  booking_type: BookingTypeEnum,
  source: z.enum(['online', 'walk_in']),
  date: z.string(),                  // "2026-12-17"
  start_time: z.string(),            // "19:00"
  end_time: z.string(),              // "21:00"
  party_size: z.number().int(),
  table: ReservationTableSchema,
  guest: ReservationGuestSchema,
  preorder_items: z.array(PreorderLineItemSchema),
  dietary_tags: z.array(DietaryTagEnum),
  kitchen_notes: z.string().nullable(),
  pricing: ReservationPricingSchema,
  payment_method_label: z.string().nullable(), // "Midtrans QRIS" / "BCA Virtual Account"
  qr_payload: z.string(),                      // konten QR untuk E-Ticket (M13/M15)
  reschedule_count: z.number().int().nonnegative().default(0),
  max_reschedules: z.number().int().positive().default(1),
  can_reschedule: z.boolean(),
  can_cancel: z.boolean(),
  hold_expires_at: z.string().datetime().nullable().optional(),
  checked_in_at: z.string().datetime().nullable().optional(),
  created_at: z.string().datetime(),
}).openapi('ReservationDetail')

export const ReservationListQuerySchema = z.object({
  branch_id: z.string().optional(),
  status: ReservationStatusEnum.optional(),
  search: z.string().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  page: z.number().int().min(1).optional(),
  per_page: z.number().int().min(1).max(100).optional(),
}).openapi('ReservationListQuery')

export const GuestLookupRequestSchema = z.object({
  booking_code: z.string().min(4),
  contact: z.string().min(4), // email atau nomor WhatsApp (ADR-0003)
}).openapi('GuestLookupRequest')

// POST /api/v1/reservations/lookup menerbitkan short-lived guest_access_token untuk
// mengakses GET /reservations/{code}, cancel-preview, cancel, & reschedule tanpa login.
export const GuestLookupResponseSchema = z.object({
  reservation: ReservationDetailSchema,
  guest_access_token: z.string().min(16),
  guest_access_expires_at: z.string().datetime(),
}).openapi('GuestLookupResponse')

// Query verifikasi opsional bila header X-Guest-Access-Token tidak dikirim (untuk guest non-login)
export const GuestVerificationQuerySchema = z.object({
  contact: z.string().min(4).optional(),
  guest_access_token: z.string().min(16).optional(),
}).openapi('GuestVerificationQuery')

export const CancelPreviewResponseSchema = z.object({
  booking_code: z.string(),
  is_late_cancellation: z.boolean(),
  paid_amount: z.number().int().nonnegative(),
  cancellation_fee_percent: z.number().int().min(0).max(100),
  cancellation_fee_amount: z.number().int().nonnegative(),
  estimated_refund: z.number().int().nonnegative(),
  refund_eta_label: z.string(), // "3–5 business days"
}).openapi('CancelPreviewResponse')

export const CancelReservationRequestSchema = z.object({
  reason_category: z.enum(['change_of_plans', 'wrong_schedule', 'other']).optional(),
  reason_note: z.string().max(250).optional(),
  contact: z.string().min(4).optional(),            // verifikasi guest bila tanpa Sanctum/header token
  guest_access_token: z.string().min(16).optional(), // atau via header X-Guest-Access-Token
}).openapi('CancelReservationRequest')

export const RescheduleReservationRequestSchema = z.object({
  table_id: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  contact: z.string().min(4).optional(),            // verifikasi guest bila tanpa Sanctum/header token
  guest_access_token: z.string().min(16).optional(), // atau via header X-Guest-Access-Token
}).openapi('RescheduleReservationRequest')

export const AdminUpdateReservationStatusRequestSchema = z.object({
  status: z.enum(['seated', 'completed', 'no_show', 'cancelled']),
  reason: z.string().max(250).optional(),
}).openapi('AdminUpdateReservationStatusRequest')

export const QrCheckInRequestSchema = z.object({
  qr_code: z.string().min(4), // payload QR atau booking_code manual "DB-2026-8412"
}).openapi('QrCheckInRequest')
```

#### G. `payment.schema.ts` (Locked — Status Polling & Midtrans Webhook)

```ts
// Impor PaymentStatusEnum dari common.schema.ts (menghindari circular import dengan reservation.schema.ts)
import { PaymentStatusEnum } from './common.schema'

export const PaymentChannelEnum = z.enum([
  'bca_va', 'bni_va', 'bri_va', 'mandiri_bill', 'permata_va', 'cimb_va',
  'gopay', 'shopeepay', 'qris',
  'akulaku', 'kredivo',
]).openapi('PaymentChannel')

export const CreatePaymentRequestSchema = z.object({
  reservation_id: z.string().uuid(),
  channel: PaymentChannelEnum,
}).openapi('CreatePaymentRequest')

export const PaymentInstructionResponseSchema = z.object({
  payment_id: z.string().uuid(),
  order_id: z.string(),             // "DB-2026-8412"
  channel: PaymentChannelEnum,
  channel_label: z.string(),        // "BCA Virtual Account"
  method_group: z.enum(['virtual_account', 'ewallet_qris', 'paylater']),
  amount: z.number().int().nonnegative(),
  status: PaymentStatusEnum,
  expires_at: z.string().datetime(),
  // Opsional tergantung method_group:
  va_number: z.string().nullable().optional(),
  va_account_name: z.string().nullable().optional(),
  qris_string: z.string().nullable().optional(),
  qris_nmid: z.string().nullable().optional(),
  deeplink_url: z.string().url().nullable().optional(),
  snap_token: z.string().nullable().optional(), // jika hybrid dengan Midtrans Snap JS
  instructions: z.array(z.string()).default([]),
}).openapi('PaymentInstructionResponse')

// Response untuk GET /api/v1/payments/{id}/status (polling 5 detik di M11 & A10)
export const PaymentStatusResponseSchema = z.object({
  payment_id: z.string().uuid(),
  reservation_id: z.string().uuid(),
  booking_code: z.string(),
  order_id: z.string(),
  channel: PaymentChannelEnum,
  status: PaymentStatusEnum,
  reservation_status: z.enum([
    'pending_payment', 'upcoming', 'seated', 'completed', 'no_show', 'cancelled', 'expired',
  ]),
  amount: z.number().int().nonnegative(),
  paid_at: z.string().datetime().nullable().optional(),
  expires_at: z.string().datetime(),
  updated_at: z.string().datetime(),
}).openapi('PaymentStatusResponse')

// Referensi payload POST /api/v1/payments/midtrans/webhook (tanpa auth:sanctum, bebas CSRF, verifikasi signature_key)
export const MidtransWebhookPayloadSchema = z.object({
  order_id: z.string(),
  status_code: z.string(),
  gross_amount: z.string(),
  signature_key: z.string(),
  transaction_status: z.string(),
  payment_type: z.string(),
  fraud_status: z.string().nullable().optional(),
}).openapi('MidtransWebhookPayload')
```

#### H. `profile.schema.ts` & `analytics.schema.ts` (Locked — Partial Profile & Named Analytics Schemas)

```ts
// profile.schema.ts
import { DietaryTagEnum } from './common.schema'

// Response untuk GET /api/v1/profile & PATCH /api/v1/profile (menyertakan birthday & avatar_url)
export const CustomerProfileResponseSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  email: z.string().email(),
  whatsapp_number: z.string().nullable(),
  avatar_url: z.string().url().nullable(),
  birthday: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  membership_tier: z.string().nullable().optional(), // "Gold Member"
  dietary_tags: z.array(DietaryTagEnum).default([]),
  dietary_notes: z.string().max(250).nullable().optional(),
  email_verified_at: z.string().datetime().nullable().optional(),
}).openapi('CustomerProfileResponse')

// PATCH /api/v1/profile bersifat partial + mendukung avatar_url (nullable untuk hapus foto)
export const UpdateCustomerProfileRequestSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
  whatsapp_number: z.string().min(8).max(20).optional(),
  birthday: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  avatar_url: z.string().url().nullable().optional(),
}).openapi('UpdateCustomerProfileRequest')

export const DietaryPreferencesSchema = z.object({
  tags: z.array(DietaryTagEnum),
  additional_notes: z.string().max(250).nullable().optional(),
}).openapi('DietaryPreferences')

export const MediaUploadPresignRequestSchema = z.object({
  context: z.enum(['avatar', 'menu_dish', 'floor_plan']),
  file_name: z.string(),
  content_type: z.enum(['image/jpeg', 'image/png', 'image/webp']),
  file_size_bytes: z.number().int().max(5 * 1024 * 1024), // Max 5 MB (M18b2/A14b/A16b)
}).openapi('MediaUploadPresignRequest')

export const MediaUploadPresignResponseSchema = z.object({
  upload_url: z.string().url(),
  public_url: z.string().url(),
  key: z.string(),
}).openapi('MediaUploadPresignResponse')

// analytics.schema.ts
// Definisi deterministik week_of_month (1..5):
//   1 = hari 1–7, 2 = hari 8–14, 3 = hari 15–21, 4 = hari 22–28, 5 = hari 29–31
export const AdminDashboardQuerySchema = z.object({
  branch_id: z.string().default('senopati').optional(),
  month: z.string().regex(/^\d{4}-\d{2}$/), // "2026-12"
  week_of_month: z.number().int().min(1).max(5).default(3),
}).openapi('AdminDashboardQuery')

// Named nested schemas wajib sesuai DG-6 (Locked — Opsi A)
export const RevenueSummarySchema = z.object({
  total: z.number().int().nonnegative(),
  growth_percent: z.number(),
  preorder_total: z.number().int().nonnegative(),
  deposit_total: z.number().int().nonnegative(),
  occupancy_percent: z.number().min(0).max(100),
}).openapi('RevenueSummary')

export const DailyRevenuePointSchema = z.object({
  day_label: z.string(), // "Mon".."Sun"
  date: z.string(),
  amount: z.number().int().nonnegative(),
  is_peak: z.boolean(),
}).openapi('DailyRevenuePoint')

export const TodayBookingsSummarySchema = z.object({
  total: z.number().int().nonnegative(),
  delta_vs_yesterday: z.number().int(),
  seated: z.number().int().nonnegative(),
  upcoming: z.number().int().nonnegative(),
  no_show: z.number().int().nonnegative(),
  no_show_rate_percent: z.number().min(0).max(100),
}).openapi('TodayBookingsSummary')

export const TopPreorderedItemSchema = z.object({
  rank: z.number().int().min(1),
  menu_item_id: z.string().uuid(),
  name: z.string(),
  order_count: z.number().int().nonnegative(),
  revenue: z.number().int().nonnegative(),
}).openapi('TopPreorderedItem')

export const AdminDashboardResponseSchema = z.object({
  branch_name: z.string(),
  as_of_date: z.string(),
  revenue: RevenueSummarySchema,
  daily_revenue: z.array(DailyRevenuePointSchema),
  today_bookings: TodayBookingsSummarySchema,
  top_preordered: z.array(TopPreorderedItemSchema),
}).openapi('AdminDashboardResponse')
```

#### I. Client Form / View Model (Zustand Local State — Non-API)

- **`useBookingCartStore`** (`frontend/src/stores/booking-cart.store.ts`):
  - `branchId`, `items: Record<menuItemId, { item: MenuItem; quantity: number; note?: string }>`, `voucherCode`, `appliedDiscount`, `dietaryTags: string[]`, `kitchenNotes: string`, `selectedArea`, `selectedDate`, `selectedSlot`, `selectedTableId`, `partySize`, `activeHoldId`, `holdExpiresAt`.
  - Selector terkomputasi: `subtotal`, `itemCount`, `isDepositWaived` (`itemCount > 0`), `depositAmount` (`50_000` jika cart kosong, `0` jika ada pre-order), `totalAmount`.
- **`useWalkInStore`** (`frontend/src/stores/walk-in.store.ts`):
  - Terisolasi penuh dari cart customer! Menyimpan `bookingType`, `guestName`, `guestWhatsapp`, `partySize`, `items`, `voucherCode`, `selectedArea`, `selectedDate`, `selectedSlot`, `selectedTableId`.
- **`useAuthStore`** (`frontend/src/stores/auth.store.ts`):
  - Memisahkan `clientSession` (persist key `dinebook-client-auth`) dan `adminSession` (persist key `dinebook-admin-auth`) dengan `setClientSession()`, `clearClientSession()`, `setAdminSession()`, `clearAdminSession()` agar sesi Client & Admin tidak saling bocor (sesuai aturan *Strict Client / Admin Flow Isolation* di `.figcraft`).

---

## 4. Daftar Gap, Inkonsistensi & Risiko (Status Keputusan Owner)

*(Status terkini: **Seluruh 6 Decision Gates — `DG-1`, `DG-2`, `DG-3` (Opsi A), `DG-4`, `DG-5`, dan `DG-6` (Opsi A) — sudah TERKUNCI (6/6 Locked by Owner)** beserta keputusan **Katalog Menu & Status `Sold Out` Per Cabang (`branch_id`)**.)*

| # | Area | Status | Inkonsistensi / Gap Awal | Keputusan Final (Locked) / Mitigasi Aktif |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Single Restaurant vs 3 Branches (`DG-1`)** | **Locked (Owner)** | Draft awal PRD menyatakan v1 *single restaurant* (out of scope multi-branch), tetapi `.figcraft` (`M1`, `M14`, `M18e`, `A1`, `A2`, `A16`) & `public/images/branches/` sudah menampilkan 3 cabang (**Senopati**, **Kemang**, **PIK 2**). | **Keputusan Final (Locked by Owner)**: Gunakan `branch_id` fleksibel di DTO dengan default `'senopati'`. Visibilitas cabang lain dikontrol via feature flag tanpa mengubah skema. Katalog menu, status `Sold Out`, dan validasi voucher juga menyertakan `branch_id` per cabang (terkonsolidasi di [`docs/PRD.md`](../../PRD.md#12-branch-strategy-dg-1-locked)). |
| **2** | **Konflik Policy Hold & Cancel (`DG-2`)** | **Locked (Owner)** | PRD, `M11` (`14:48`), & `M15b` menyebut hold **15 menit** dan gratis batal **≥ 24 jam** (`< 24 jam` kena fee 50%). Namun `M18f` & `E1` di `.figcraft` menulis hold **10 menit**, batal **2 jam**, reschedule **1 jam**. | **Keputusan Final (Locked by Owner)**: Dikunci ke aturan PRD/ADR-0002 — **hold 15 menit**, **batal gratis ≥ 24 jam** (`< 24 jam` fee 50%), **reschedule H-24 max 1x**. Copy pada `M18f` (Policy) & `E1` (Hold Expired) wajib disamakan via `constants.ts`. |
| **3** | **Auth Client OTP & `whatsapp_number` (`DG-3`)** | **Locked (Owner — Opsi A)** | Backend `Auth` (`/api/v1/auth/*`) boilerplate hanya mendukung `email + password` dan reset via link token; `.figcraft` (`M7–M9`) mendukung login **Email/WhatsApp**, register dengan `whatsapp_number`, dan **OTP 6 digit**. | **Keputusan Final (Locked — Opsi A)**: Implementasi penuh kontrak OTP 6-digit (`/auth/otp/send`, `/auth/otp/verify`, `/auth/password/reset-otp`, Redis TTL 5 menit, rate limit ketat) di balik `OtpDeliveryChannelInterface`; rilis v1 via **Email (Mailpit/SMTP)**, WhatsApp siap plug-in lewat `.env`. Tambah `whatsapp_number` & login `identifier` (Email/WA); `register` tidak mewajibkan `password_confirmation`. |
| **4** | **Modul Domain Backend Belum Ada** | *Mitigasi Aktif* | `backend/app/Modules/` saat ini baru memiliki `Auth`, `User`, `Role`, `Permission`, `Core`. Modul `Branch`, `FloorPlan`, `Menu`, `Reservation`, `Voucher`, `Payment`, `Profile`, `Analytics` dibangun paralel. | **Mitigasi**: Manfaatkan flag `VITE_USE_MOCK=true` di `api-client.ts` + mock fixtures Fase 1 agar seluruh UI frontend dapat dibangun & dites paralel sambil backend membangun modul sesuai `shared/openapi.json` & [`docs/plan/backend/README.md`](../backend/README.md). |
| **5** | **Fitur PRD vs `.figcraft` Admin (`DG-4`)** | **Locked (Owner)** | Draft awal PRD menyebut Admin **Waitlist**, **Shift CRUD**, dan **Live Floor Map / Table Coordinate CRUD**. Di `.figcraft` Pages 5–7 (`A0–A18`), yang tersedia adalah Dashboard, Bookings, Walk-in Floor Map, QR Scan, Menu Manager, Vouchers, Profile. | **Keputusan Final (Locked by Owner)**: Admin v1 mengikuti cakupan penuh `.figcraft` **`A0–A18`**; **Waitlist**, **Shift CRUD**, dan **Table Coordinate CRUD** dipindahkan ke **Post-v1 / Out of Scope v1** (terkonsolidasi di [`docs/PRD.md`](../../PRD.md#13-out-of-scope-and-post-v1-dg-4-locked)). |
| **6** | **Label Kategori `Snack` vs `Sides` (`DG-5`)** | **Locked (Owner)** | Client Catalog (`M2`) memakai kategori **`Snack`**, sedangkan Admin Menu Manager (`A13`) memakai **`Sides`** untuk item yang sama (`Crispy Truffle Fries`). | **Keputusan Final (Locked by Owner)**: Seragamkan slug **`'snack'`** & label UI **`Snack`** di Client (`M2`) dan Admin (`A13`); di BE simpan sebagai kolom `varchar` yang divalidasi PHP Backed Enum `MenuCategory`. |
| **7** | **Upgrade `generate-php-dto.mjs` & Named Schemas (`DG-6`)** | **Locked (Owner — Opsi A)** | Script generator PHP DTO boilerplate belum mendukung `$ref`, nested object, `nullable`, sorting parameter, PHPDoc generics, maupun cleanup stale files. | **Keputusan Final (Locked — Opsi A)**: Upgrade penuh `scripts/generate-php-dto.mjs` oleh bot `Backend` (resolve `$ref` → `*Dto`, `nullable: true` → `?Type`, sorting required sebelum optional, PHPDoc generics Larastan/PHPStan, cleanup stale files) + wajibkan **named schema** untuk seluruh nested object penting (`ReservationTable`, `ReservationGuest`, `ReservationPricing`, `RevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, `TopPreorderedItem`, dll.). |
| **8** | **Perhitungan Promo di Mockup `A3`** | *Mitigasi Aktif* | Pada layar `.figcraft` `A3/A4`, item subtotal `Rp 590.000` dengan `Promo (DINE15)` tertulis `-Rp 3.500` (typo mockup dari `15%`), padahal di `M4` tertulis benar `-Rp 103.500`. | **Mitigasi**: Jangan hardcode angka dari mockup; selalu hitung diskon secara deterministik di backend & preview util frontend (`pricing.ts`) berdasarkan `discount_type`, `discount_value`, dan `max_discount`. |
