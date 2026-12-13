# DineBook (Dine Space) — Product Requirements Document (PRD)

> **Status Dokumen**: Single Source of Truth Produk & Arsitektur v1 (Terkonsolidasi & 100% Sinkron `.figcraft` + Seluruh 6 Decision Gates `DG-1` s.d. `DG-6` Locked by Owner)
> **Target Pembaca**: Bot `Frontend`, `Backend`, `Testing`, `Deploy`, dan `Docs`
> **Sumber Desain UI/UX**: `.figcraft/dinebook.figcraft` (7 halaman, 219 design variables, 786 layar responsif Light & Warm Espresso Dark, 4.780 interaksi) & `docs/result/design/phase-1..7.md`
> **Roadmap & Kontrak Eksekusi**: [`plan/README.md`](./plan/README.md) · [`plan/backend/README.md`](./plan/backend/README.md) · [`plan/references/frontend-dto-schemas.md`](./plan/references/frontend-dto-schemas.md) · [`result/README.md`](./result/README.md)

---

## 1. Product Vision, Scope v1, and Branch Strategy

### 1.1 Product Vision and Platform Overview
**DineBook (Dine Space)** adalah aplikasi web *Restaurant Booking, Pre-order Menu, & Table Reservation System* untuk mengelola reservasi meja 2D interaktif, pre-order menu dengan voucher, pembayaran Midtrans, e-ticket QR, dan operasional harian restoran.

- **Bahasa UI**: **Full English** pada seluruh layar Client Portal dan Admin / Staff Portal.
- **Tema Visual**: **Light** dan **Warm Espresso Dark** (parity penuh di semua halaman).
- **Viewport Responsif**: 3 breakpoint target — Mobile (`390px`), Tablet (`768px`), dan Laptop/Desktop (`1440px`).
- **Dining Areas**: Setiap cabang mendukung zona **Indoor**, **Outdoor**, dan **VIP**.

### 1.2 Branch Strategy (DG-1 Locked)
- **Keputusan Final (`DG-1` — Locked by Owner)**: Seluruh DTO dan kontrak API mendukung `branch_id` secara fleksibel dengan nilai default **`'senopati'`**.
- **Cabang Desain v1**: Antarmuka `.figcraft` menampilkan 3 cabang resmi — **Senopati**, **Kemang**, dan **PIK 2** (lengkap dengan aset di `frontend/public/images/branches/`).
- **Kontrol Visibilitas**: Penampilan cabang tambahan (di luar cabang default `'senopati'`) dikontrol lewat **feature flag** tanpa mengubah skema DTO, kontrak OpenAPI, maupun struktur database.

### 1.3 Out of Scope and Post-v1 (DG-4 Locked)
Item berikut secara eksplisit **di luar cakupan rilis v1**:
- Multi-tenant SaaS antar-restoran pihak ketiga (seluruh cabang yang didukung berada di bawah satu brand restoran DineBook).
- Integrasi sistem POS pihak ketiga.
- Drag-and-drop visual floor plan builder (lihat [ADR-0005](#adr-0005-coordinate-based-svg-floor-map-over-drag-and-drop-builder)).
- **Admin Post-v1 (`DG-4` — Locked by Owner)**: **Waitlist management**, **Shift CRUD**, dan **Table Coordinate CRUD** dipindahkan ke Post-v1. Cakupan Admin v1 mengikuti secara penuh seluruh layar `.figcraft` **`A0–A18`** (beserta error states `AE1–AE5` dan skeleton `AS1–AS8`).

---

## 2. User Roles and Portal Isolation

| Role | Autentikasi | Cakupan Akses & Kemampuan Utama |
| :--- | :--- | :--- |
| **Guest** | Tanpa login | Menjelajahi cabang & menu, melakukan reservasi meja + deposit/pre-order + voucher, membayar lewat Midtrans, serta melakukan lookup e-ticket QR, cancel, dan reschedule mandiri menggunakan kombinasi **booking code + email/WhatsApp**. |
| **Customer** | Login opsional (Laravel Sanctum, `clientSession`) | Seluruh kemampuan **Guest**, ditambah riwayat reservasi terpusat (`All/Upcoming/Completed/Cancelled`), manajemen profil & avatar, daftar voucher pribadi, serta penyimpanan preferensi diet (*dietary preferences*). |
| **Admin / Staff** | Login wajib via `/admin/login` (Laravel Sanctum, `adminSession`; role `admin`, `staff`, atau `host`) | Mengakses portal operasional `/admin/*`: analitik dashboard, manajemen bookings & transisi status, wizard reservasi walk-in, QR check-in scanner, manajemen menu & stok, manajemen voucher, serta profil staf. |

**Strict Portal & Session Isolation**:
- Portal Client (`/*`, pathless layout `_client.tsx`) dan Portal Admin (`/admin/*`, pathless layout `_admin.tsx` + route guard `beforeLoad`) **terisolasi ketat** dari sisi routing, navigasi, maupun penyimpanan sesi (`clientSession` vs `adminSession`).
- Akun dengan role `customer` **ditolak** masuk ke `/admin/*`; logout dari satu portal tidak menghapus sesi maupun keranjang portal lainnya.

---

## 3. Business Rules and Policies

### 3.1 Time Slots and Dining Duration
- **Interval Time Slot**: **30 menit** (contoh: `18:00–20:00`, `18:30–20:30`, `19:00–21:00`).
- **Durasi Makan Default**: **2 jam** per reservasi.
- **Validasi Kapasitas**: Meja dengan `capacity < party_size` ditandai `insufficient_capacity` dan tidak dapat dipilih.

### 3.2 Concurrency Control and Temporary Hold
- **Double-Booking Prevention**: Pengecekan ketersediaan slot dan pembuatan hold/reservasi dibungkus dalam transaksi database MySQL/MariaDB dengan pessimistic locking (`lockForUpdate()`) pada meja dan irisan jadwal terkait (lihat [ADR-0002](#adr-0002-pessimistic-locking-and-temporary-hold-for-double-booking-prevention)).
- **Temporary Hold (`DG-2` — Locked by Owner)**: Meja yang dipilih dikunci sementara selama **15 menit** saat menunggu pembayaran Midtrans. Hold yang melewati `expires_at` tanpa pembayaran lunas dilepas otomatis (*auto-release*) oleh Laravel Queue / Scheduler berbasis Redis.

### 3.3 Table Deposit vs Menu Pre-order and Vouchers
- **Tanpa Menu Pre-order (`table_deposit`)**: Tamu membayar **Table Deposit tetap Rp 50.000** (dipotong dari tagihan akhir saat makan / dapat di-refund sesuai kebijakan pembatalan).
- **Dengan Menu Pre-order (`preorder_menu`)**: **Table Deposit di-waive (Rp 0 / `Table Deposit Waived ✓`)**; tamu membayar total harga menu pre-order setelah diskon voucher.
- **Perhitungan Voucher**: Diskon (`percentage` dengan opsional `max_discount`, atau `fixed`) dihitung secara deterministik berdasarkan `min_spend`, `applies_to`, `target_guest`, `valid_until`, dan `usage_quota` (tidak boleh meng-hardcode angka mockup). Seluruh nilai nominal Rupiah disimpan dan ditransfer sebagai **integer** (`Rp`).

### 3.4 Cancel and Reschedule Policy (DG-2 Locked)
- **Keputusan Final (`DG-2` — Locked by Owner)**:
  - **Batal Gratis (`≥ 24 jam` sebelum jadwal)**: **Refund 100%** (`cancellation_fee_percent = 0`).
  - **Batal Terlambat (`< 24 jam` sebelum jadwal)**: Dikenakan **biaya pembatalan 50%** (`cancellation_fee_percent = 50`, estimasi refund 50%, ETA `3–5 business days`).
  - **Reschedule**: Diperbolehkan hingga **H-24 jam** sebelum jadwal, **maksimal 1x per reservasi** (`max_reschedules = 1`; tombol reschedule dinonaktifkan dengan status `1/1 used` setelah dipakai).
- **Konsistensi Copy UI**: Seluruh copy kebijakan di layar **Policy (`M18f`)**, **Hold Expired (`E1`)**, **Deposit (`M6`)**, **Checkout (`M11`)**, dan **Cancel Preview (`M15b`)** wajib mengambil konstanta tunggal dari `constants.ts` (hold **15 menit**, batal gratis **≥ 24 jam**, `< 24 jam` fee **50%**, reschedule **H-24 max 1x**) — menggantikan copy lama 10 menit / 2 jam / 1 jam yang ada di beberapa layar mockup `.figcraft`.

---

## 4. Functional Requirements

### 4.1 Client Portal
Mencakup layar `.figcraft` **`M0–M18f`**, error states **`E1–E7`**, dan skeleton parity **`S1–S6`**:

1. **Discovery & Branch Hero Carousel (`M0–M1f`, `S1`)**:
   - Splash screen (`M0`), landing page dengan auto-carousel 3 cabang (`Senopati`, `Kemang`, `PIK 2`, dikontrol feature flag per `DG-1`), quick area selector (`Indoor`, `Outdoor`, `VIP`), dan highlight Signature Menu.
2. **Menu Catalog & Dish Detail (`M2–M3f`, `E4`, `S2–S3`)**:
   - Pencarian real-time, filter 5 kategori (`Wagyu`, `Seafood`, `Dessert`, `Drinks`, `Snack` — slug `'snack'` & label UI `Snack` dikunci via `DG-5` Locked), status `Sold Out` (`is_available = false`) **per cabang (`branch_id`)**, empty search state (`E4`), serta halaman detail hidangan (`M3–M3f`: rating, prep time, kalori, deskripsi, alergen, badge Halal/Vegetarian, catatan khusus per item, quantity stepper).
3. **Pre-order Cart, Vouchers & Kitchen/Dietary Notes (`M4–M4c`, `E5`, `S4–S5`)**:
   - Keranjang pre-order (`M4`) dengan subtotal, potongan voucher, indikator `Table Deposit Waived ✓`, total akhir, dan empty cart state (`E5`).
   - Voucher picker & input manual (`M4b`) dengan validasi ke `/api/v1/vouchers/validate` (menyertakan `branch_id` aktif).
   - Kitchen & dietary notes (`M4c`) dengan quick chips (enum `snake_case`: `halal`, `no_garlic`, `less_spicy`, `birthday`, `no_peanuts`, `baby_chair`, dsb.) serta textarea maksimal 250 karakter.
4. **Interactive 2D SVG Floor Map, Date/Slot Picker, Hold & Deposit Gate (`M5–M6`, `E3`)**:
   - Peta 2D SVG interaktif (`Indoor`, `Outdoor`, `VIP`, `viewBox="0 0 718 300"`) dengan node meja berbasis koordinat absolut SVG (`pos_x` `0..718`, `pos_y` `0..300`, `shape`), 6 state visual (`available`, `selected`, `reserved`, `occupied`, `held`, `insufficient_capacity`), aksesibilitas keyboard + alternatif dropdown (`M5e`), polling ketersediaan 10 detik ([ADR-0004](#adr-0004-polling-over-websockets-for-live-floor-map)), dan state penuh (`E3`).
   - Calendar date picker overlay (`M5f`), time slot picker interval 30 menit (durasi 2 jam), party size stepper, dan form guest details (terbuka bagi Guest tanpa login).
   - Pembuatan temporary hold 15 menit (`POST /api/v1/floor-plan/holds`) sebelum bercabang ke Deposit Gate (`M6`, Rp 50.000 dengan upsell pre-order) atau langsung Checkout (`M10`).
5. **Hybrid Customer Auth (`M7–M9`)**:
   - Login (`M7`: `identifier` Email/WhatsApp + Password), Register (`M7b`: tanpa wajib `password_confirmation`, menyertakan `whatsapp_number`), Reset Password (`M7c`), Verify 6-digit OTP (`M8`), dan Create New Password (`M9`), dengan opsi tetap lanjut sebagai Guest ([ADR-0003](#adr-0003-hybrid-guest-booking-with-sanctum-auth)).
   - **Keputusan Final `DG-3` (Locked — Opsi A)**: Implementasi penuh kontrak OTP 6-digit (`/api/v1/auth/otp/send`, `/api/v1/auth/otp/verify`, `/api/v1/auth/password/reset-otp`, Redis TTL 5 menit, rate limit ketat) di balik `OtpDeliveryChannelInterface`; rilis v1 dikirim melalui **Email (Mailpit/SMTP)**, sedangkan kanal WhatsApp siap plug-in melalui konfigurasi `.env`.
6. **Midtrans Checkout, Webhook & Digital E-Ticket QR (`M10–M13`, `E1–E2`)**:
   - Pemilihan 11 kanal pembayaran (`M10–M10c`): 6 Bank VA (`BCA`, `BNI`, `BRI`, `Mandiri`, `Permata`, `CIMB`), E-Wallet/QRIS (`GoPay`, `ShopeePay`, `QRIS`), dan PayLater (`Akulaku`, `Kredivo`).
   - Layar instruksi bayar aktif (`M11–M11c`) dengan countdown hold 15 menit, copy nomor VA, simpan QRIS, deeplink app, tombol cek status (`GET /api/v1/payments/{id}/status`), serta penanganan Hold Expired (`E1`) dan Payment Failed (`E2`).
   - Backend webhook Midtrans (`POST /api/v1/payments/midtrans/webhook`, tanpa `auth:sanctum`, bebas CSRF) memverifikasi `signature_key` dan memperbarui status pembayaran & reservasi secara otomatis (`pending`, `paid`, `expired`, `cancelled`, `refunded`).
   - Layar konfirmasi (`M12`) dan **Digital E-Ticket QR (`M13`/`M15`)** dengan kode booking monospace (`DB-2026-8412`), QR `qrcode.react`, detail meja/pre-order/harga, dan mode cetak bersih (`@media print`).
7. **Guest Lookup & Customer Self-Service (`M13–M17`, `E6`, `S6`)**:
   - Guest lookup dengan `booking_code + email/WhatsApp` (`POST /api/v1/reservations/lookup`, error `E6` bila tidak ditemukan) menghasilkan short-lived `guest_access_token`; seluruh operasi guest self-service (`GET /reservations/{code}`, `cancel-preview`, `cancel`, `reschedule`) wajib menyertakan verifikasi `contact` atau `guest_access_token`.
   - Riwayat booking customer ber-tab (`All`, `Upcoming`, `Completed`, `Cancelled`, `M14–M14e`, `S6`).
   - Cancel & Refund preview (`M15b`) sesuai kebijakan `DG-2` Locked (0% vs 50% fee + alasan batal).
   - Reschedule (`M16–M17`) yang me-reuse komponen `InteractiveFloorMap`, calendar, dan slot picker dengan batasan H-24 dan max 1x (`1/1 used`).
8. **Customer Profile, Preferences & Info (`M18–M18f`)**:
   - Profil & Dark Mode toggle (`M18`), Edit Profile (`M18b`), Avatar Upload via AWS S3 presigned URL max 5 MB (`M18b2`), Vouchers (`M18c`), Dietary Preferences (`M18d`), Help & Branches (`M18e`), Policy (`M18f`), serta Global Offline/API Error Boundary (`E7`).

### 4.2 Admin and Staff Portal (DG-4 Locked)
Mencakup layar `.figcraft` **`A0–A18`**, error states **`AE1–AE5`**, dan skeleton parity **`AS1–AS8`** (Waitlist, Shift CRUD, dan Table Coordinate CRUD di luar scope v1 sesuai `DG-4` Locked):

1. **Staff Login, Session Expiry & Staff Profile (`A0`, `A16`, `A16b`, `AE5`)**:
   - Login staf (`email + password`) via `/api/v1/auth/login` dengan validasi role (`admin|staff|host`), guard sesi berakhir (`?reason=expired` → `AE5`), serta profil staf (`staff_code`, `assigned_branch_id`, info baca-saja `current_shift`, Dark Mode toggle, upload avatar `A16b`, logout terisolasi).
2. **Dashboard Analytics (`A1`, `AS1`)**:
   - Kartu Espresso Revenue Hero (`#2C1E16`) dengan filter `Month` & `Week`, growth `%`, breakdown **Pre-order vs Deposit**, **Occupancy %**, Daily Revenue bar chart (`Mon–Sun`), ringkasan Today's Bookings (`Total`, `Seated`, `Upcoming`, `No-Show` + rate `%`), dan daftar Top Pre-ordered dishes.
3. **Bookings Management & Optimistic Status Transitions (`A2–A4`, `AE2`, `AS2–AS3`)**:
   - Pencarian kode booking / nama tamu, 6 tab status (`All`, `Upcoming`, `Seated`, `Completed`, `No-Show`, `Cancelled`), empty state (`AE2`), dan detail booking (`A3`/`A4`).
   - Transisi status dengan **TanStack Query Optimistic Updates** + rollback otomatis: `Upcoming` → `Seated` (`Mark as Seated`) → `Completed` (`Mark as Completed`), atau `No-Show` / `Cancelled` (`Mark No-Show / Cancel & Refund`).
4. **Walk-in Reservation Wizard (`A5–A11`, `AE3`, `AS4–AS6`)**:
   - Wizard multi-langkah terisolasi (`useWalkInStore`) untuk tamu datang langsung (`source: 'walk_in'`): pilih tipe (`Table Deposit` vs `Pre-order Menu`), menu & cart + voucher (berbasis `branch_id` aktif), input data tamu + 2D Floor Map, hingga pembayaran Midtrans (error state `AE3`). Backend wajib menolak `source: 'walk_in'` (`403 FORBIDDEN`) untuk non-staff pada `POST /api/v1/reservations` (atau memisahkannya ke `POST /api/v1/admin/bookings`).
5. **QR Ticket Check-In Scanner (`A12`, `AE1`)**:
   - Scanner kamera QR (`@yudiel/react-qr-scanner`) dengan debounce anti double-submit + fallback input kode manual (`DB-2026-8412`). Validasi via `POST /api/v1/admin/check-in` mengarah ke detail booking (`A3/A4`) atau error `AE1` (`Invalid / Already Used Ticket`).
6. **Menu & Stock Manager (`A13–A15`, `A14b`, `AS7–AS8`)**:
   - CRUD item menu per cabang (`branch_id`, `PUT /api/v1/admin/menu/{id}`), 5 kategori seragam (`wagyu`, `seafood`, `dessert`, `drinks`, `snack` dengan label UI `Snack` — `DG-5` Locked; disimpan sebagai `varchar` divalidasi PHP Backed Enum `MenuCategory`), upload foto 1:1 ke AWS S3 (`A14b`), serta instant stock toggle per cabang (`PATCH /api/v1/admin/menu/{id}/stock`, `Available` ↔ `Sold Out`) dengan optimistic update.
7. **Voucher Manager (`A17–A18`)**:
   - CRUD voucher promo (`PUT /api/v1/admin/vouchers/{id}`, `code`, `discount_type` `%`/`Rp`, `discount_value`, `applies_to`, `target_guest`, `min_spend`, `max_discount`, `valid_until`, `usage_quota`) serta toggle aktif (`PATCH /api/v1/admin/vouchers/{id}/toggle` dengan payload `{ is_active: boolean }`) dengan optimistic update.
8. **Admin Server Error Boundary (`AE4`)**: Penanganan kegagalan server terisolasi di layout `_admin.tsx`.

---

## 5. Technical Architecture, Visual Identity, and Contract Pipeline

### 5.1 Monorepo and Stack Architecture

| Layer / Direktori | Teknologi & Konvensi Aktual |
| :--- | :--- |
| **`backend/`** | **Laravel 13** (`^13`), **PHP 8.3** (`^8.3`), **Laravel Sanctum** (`^4.0`), Modular Monolith di `backend/app/Modules/`. Modul eksisting: `Core`, `Auth`, `User`, `Role`, `Permission`. Modul domain baru yang dibangun: `Branch`, `Menu`, `FloorPlan`, `Voucher`, `Reservation`, `Payment`, `Profile`, `Analytics`. Generated PHP DTO di `backend/app/DTOs/Generated/` + Swagger di `backend/app/Swagger/`. |
| **`frontend/`** | **React 19** (`19.3.1`), **Vite 8** (`8.3.2`), **TypeScript 6** (`~6.0.3`, `strict: true`), **Tailwind CSS v4** (`4.3.3`), **`@base-ui/react`** (`^1.9.0`, pola `useRender`/`mergeProps`), `lucide-react`, **TanStack Router** (file-based `src/routes/`), **TanStack Query v5** (server state & 10s polling), **Zustand v5** (3 store terisolasi: `auth`, `booking-cart`, `walk-in`), **Zod v4** + **`@asteasolutions/zod-to-openapi`**, **React Hook Form** + `@hookform/resolvers`, **`qrcode.react`**, **`@yudiel/react-qr-scanner`**. Feature modules di `frontend/src/features/`. |
| **`shared/` & `scripts/`** | `shared/openapi.json` (OpenAPI 3.0.3) sebagai kontrak tunggal Frontend ↔ Backend; `frontend/scripts/generate-openapi.ts` (Zod → OpenAPI) dan `scripts/generate-php-dto.mjs` (OpenAPI → PHP readonly DTO via `make generate-dto`). |
| **`docker/` & Infra** | `docker/docker-compose.yml` (PHP-FPM `app`, **MariaDB 11.4** `db`, **Redis 7** `redis` untuk Queue Worker & Scheduler, **Mailpit** `mailpit`, **Nginx 1.27** `nginx`). Object storage: **AWS S3** (`league/flysystem-aws-s3-v3`, presigned URL max 5 MB). Payment: **Midtrans Sandbox**. Deployment target: **AWS EC2** (multi-stage Dockerfiles + Nginx reverse proxy routing `/api` → Laravel dan `/` → React SPA). |

### 5.2 API Contract and DTO Pipeline
- **Prefix & Konvensi**: Seluruh endpoint menggunakan prefix **`/api/v1/*`** dan penamaan payload JSON **`snake_case`** penuh (termasuk modul `Auth` eksisting yang wajib distandarisasi ke `ApiResponse::success()`).
- **Standard Envelope** (selaras `backend/app/Modules/Core/Support/ApiResponse.php`):
  - Success: `{ status: "success", message, data }` (untuk `POST /auth/logout` → `data: null`)
  - Paginated: `{ status: "success", message, data: [], meta, links }` (`links`: `first`, `last`, `prev`, `next` nullable)
  - Error: `{ status: "error", error_code, message, errors }` — `errors` **wajib berupa JSON object `{}`** (bukan `[]`; backend cast `[]` → `new \stdClass()`, frontend defensif). `bootstrap/app.php` menangani 401 (`UNAUTHORIZED`), 403 (`FORBIDDEN`), 429 (`RATE_LIMITED`), dan 500 (`INTERNAL_ERROR`) dalam format `ApiErrorSchema`.
- **Single Source of Truth DTO (`DG-6` Locked — Opsi A)**: 10 file skema Zod di `frontend/src/schemas/` (`common`, `auth`, `branch`, `menu`, `floor-plan`, `voucher`, `reservation`, `payment`, `profile`, `analytics`) — dengan **named schema** untuk seluruh nested object penting — didaftarkan ke `shared/openapi.json` lalu di-generate ke PHP readonly DTO via `scripts/generate-php-dto.mjs` yang di-upgrade penuh (resolve `$ref` → `*Dto`, `nullable: true` → `?Type`, sorting required sebelum optional, PHPDoc generics Larastan/PHPStan, cleanup stale files). Detail lengkap di [`plan/references/frontend-dto-schemas.md`](./plan/references/frontend-dto-schemas.md) dan [`plan/backend/README.md`](./plan/backend/README.md).
- **Paralelisasi FE ↔ BE**: Frontend menyediakan mock router (`VITE_USE_MOCK=true`) yang tervalidasi penuh oleh skema Zod sehingga pengembangan UI dapat berjalan paralel sementara modul domain backend dibangun.

### 5.3 Visual Identity and Design System
Selaras dengan `.figcraft/dinebook.figcraft` (`01 - Foundations`, 219 variables):

- **Tipografi**: Font utama **`Satoshi`** (`400`, `500`, `600`, `700`, fallback `Inter` / `ui-sans-serif`) dan **`ui-monospace`** untuk kode booking (`DB-2026-8412`) & nomor VA.
- **Palet Warna Semantik**:

| Token | Light Theme | Warm Espresso Dark Theme |
| :--- | :--- | :--- |
| **Page Canvas** | `#FAF8F5` | `#12100E` |
| **Surface Card / Nav / Input** | `#FFFFFF` / `#FFFFFF` / `#F5F5F7` | `#231F1D` / `#262220` / `#2A2523` |
| **Border / Strong Border** | `#EDE4D8` / `#DDD5CC` | `#332E2B` / `#4A3F38` |
| **Text Primary / Secondary / Muted** | `#1C1917` / `#6B625B` / `#8A7B70` | `#FAF8F5` / `#A8A29E` / `#8A7B70` |
| **Primary Brand (Warm Amber)** | `#C87A2B` (hover `#A6621E`, fg `#FFFFFF`) | `#E09142` (hover `#C87A2B`, fg `#12100E`) |
| **Warm Accent Tint / Hold Banner** | `#FEF3E8` / `#FEF3C7` | `#3B2618` / `#2F2114` |
| **Espresso Hero (Admin `A1`)** | `#2C1E16` | `#2C1E16` |
| **Status (Success / Warning / Error / Info)** | `#16A34A` / `#D97706` / `#DC2626` / `#2563EB` | `#22C55E` / `#D97706` / `#DC2626` / `#5182EF` |

### 5.4 Quality, Verification, and E2E Testing Gates
- **Backend Gates**: `make test` (PHPUnit), `make phpstan` (Larastan/PHPStan), `make pint` (Laravel Pint).
- **Frontend Gate**: `npm run verify` (`lint` ESLint 10 + `typecheck` TS 6 + `format:check` Prettier + `test` Vitest/Testing Library + `build` Vite 8).
- **Visual & Accessibility QA**: Parity penuh 3 viewport (`390/768/1440px`) × 2 tema (Light & Warm Espresso Dark), 14/14 skeleton & 12/12 error states, dan standar WCAG 2.2 AA.
- **E2E Testing (`Playwright`, kolaborasi dengan bot `Testing`)**:
  - `E2E-1`: Guest Pre-order Menu + Voucher + 2D Floor Map + Midtrans VA/QRIS → E-Ticket QR.
  - `E2E-2`: Table Deposit flow (tanpa pre-order) + Temporary Hold 15 menit & Hold Expiry (`E1`) + double-booking prevention (`lockForUpdate()`).
  - `E2E-3`: Guest Lookup (`DB-code + contact`) → Reschedule (verifikasi batas H-24 & limit `1/1`) & Cancel/Refund preview.
  - `E2E-4`: Admin Login (`A0`) → Isolasi guard → Dashboard (`A1`) → QR Check-in manual (`A12`) → Status `Seated` → `Completed` (`A3–A4`).
  - `E2E-5`: Admin Walk-in Wizard (`A5–A11`) + Menu Stock Toggle (`A13`) + Voucher Toggle (`A17`).

---

## 6. Domain Glossary

Daftar istilah resmi (*ubiquitous language*) yang digunakan seragam di codebase, OpenAPI, database, dan UI **DineBook**.

### 6.1 Core Domain Terms

| Term | Definition |
| :--- | :--- |
| **Branch** | Lokasi cabang restoran DineBook (`senopati`, `kemang`, `pik2`) dengan `branch_id` default `'senopati'` dan visibilitas yang dapat dikontrol melalui feature flag (`DG-1`). |
| **Area** | Zona fisik dining di dalam sebuah **Branch** yang memiliki karakteristik dan kapasitas berbeda: **Indoor**, **Outdoor**, dan **VIP**. |
| **Table** | Meja fisik di dalam sebuah **Area**, memiliki kode (`T1`, `O3`, `V1`), kapasitas kursi, bentuk (`round`, `square`, `rectangle`), koordinat 2D (`pos_x`, `pos_y`), serta status real-time (`available`, `reserved`, `occupied`, `held`). |
| **Floor Plan** | Denah lantai 2D interaktif berbasis SVG (`viewBox="0 0 718 300"`) yang merender tata letak **Area** dan node **Table** berdasarkan koordinat. |
| **Time Slot** | Jendela waktu reservasi dengan interval **30 menit** dan durasi makan default **2 jam**. |
| **Reservation** | Catatan pemesanan meja untuk **Branch**, **Table**, tanggal, dan **Time Slot** tertentu; dilengkapi kode booking unik (`DB-YYYY-NNNN`), `party_size`, `dietary_tags`, `kitchen_notes`, `source` (`online` / `walk_in`), serta status (`pending_payment`, `upcoming`, `seated`, `completed`, `no_show`, `cancelled`, `expired`). |
| **Temporary Hold** | Penguncian sementara **Table** pada **Time Slot** tertentu selama **15 menit** (`DG-2` Locked) saat menunggu pembayaran Midtrans; otomatis dilepas (*auto-release*) oleh Redis Queue/Scheduler bila kedaluwarsa. |
| **Table Deposit** | Biaya jaminan tetap **Rp 50.000** per reservasi yang dibayarkan saat tamu tidak memilih **Menu Pre-order** (`booking_type = 'table_deposit'`). |
| **Menu Pre-order** | Item makanan/minuman yang dipesan dan dibayar di muka bersamaan dengan **Reservation** (`booking_type = 'preorder_menu'`); bila dipilih, **Table Deposit** di-waive (Rp 0). |
| **Voucher** | Kode promo diskon (`percentage` atau `fixed`) dengan aturan `min_spend`, `max_discount`, `applies_to`, `target_guest`, `valid_until`, dan `usage_quota` yang dapat dipakai di checkout dan dikelola staf di Admin Voucher Manager (`A17–A18`). |
| **Payment** | Transaksi pembayaran melalui **Midtrans** (Bank VA, E-Wallet/QRIS, PayLater) untuk **Table Deposit** atau **Menu Pre-order**, dengan status: `pending`, `paid`, `expired`, `cancelled`, `refunded`. |
| **E-Ticket / Receipt** | Bukti reservasi digital yang dapat dicetak (`@media print`), memuat kode booking, QR payload, detail cabang/meja/jadwal, daftar pre-order, dan status pembayaran (`M13`/`M15`). |
| **Walk-in** | Reservasi yang dibuat langsung oleh staf di lokasi restoran melalui Walk-in Reservation Wizard (`A5–A11`) dengan penanda `source = 'walk_in'`. |
| **QR Check-in** | Proses pemindaian QR pada **E-Ticket / Receipt** (atau input kode manual) oleh staf di `/admin/check-in` (`A12`) untuk memvalidasi kedatangan tamu dan memperbarui status reservasi. |
| **Waitlist** *(Post-v1)* | Daftar tunggu tamu saat seluruh meja penuh — **ditunda ke Post-v1** (`DG-4` Locked). |
| **Shift** *(Post-v1 CRUD)* | Jadwal operasional staf (mis. Lunch/Dinner). Pada v1 hanya tampil baca-saja (`current_shift`) pada Staff Profile (`A16`); modul **Shift CRUD ditunda ke Post-v1** (`DG-4` Locked). |

### 6.2 Roles and Actors

| Role | Description |
| :--- | :--- |
| **Guest** | Pengunjung tanpa akun yang membuat **Reservation** dan mengelola booking (lookup, e-ticket, cancel, reschedule) memakai kode booking + email/WhatsApp. |
| **Customer** | Tamu yang login opsional (via Laravel Sanctum `clientSession`) untuk melihat riwayat **Reservation**, mengelola profil/avatar, voucher, dan preferensi diet. |
| **Admin / Staff** | Pengelola/staf restoran (`admin`, `staff`, `host`) yang login wajib ke Portal Admin (`/admin/*` via `adminSession`) untuk analitik, manajemen bookings, walk-in, QR check-in, manajemen menu & stok, serta voucher. |

---

## 7. Architecture Decision Records

### ADR-0001: Modular Monolith over Microservices
- **Status**: Accepted *(Updated for Laravel 13 & `app/Modules/Core/`)*
- **Decision**: Backend **Laravel 13 (PHP 8.3)** disusun sebagai **Modular Monolith** di bawah `backend/app/Modules/` dengan kernel bersama di **`app/Modules/Core/`** (menggantikan konsep `app/Shared/` pada draft awal). Modul boilerplate eksisting (`Core`, `Auth`, `User`, `Role`, `Permission`) diperluas dengan modul domain baru (`Branch`, `Menu`, `FloorPlan`, `Voucher`, `Reservation`, `Payment`, `Profile`, `Analytics`), bukan flat MVC maupun microservices terpisah.
- **Considered Options**: Flat Laravel MVC (cepat kusut antara reservation locking, payment webhook, dan analitik); Microservices (menambah latensi jaringan, kompleksitas distributed transaction saat penguncian meja, dan beban operasional EC2).
- **Consequences**: Komunikasi lintas modul wajib melalui service interface, DTO, atau domain events daripada mengakses langsung Eloquent model modul lain.

### ADR-0002: Pessimistic Locking and Temporary Hold for Double-Booking Prevention
- **Status**: Accepted *(Locked by Owner via `DG-2`)*
- **Decision**: Pengecekan ketersediaan slot dan pembuatan hold/reservasi dibungkus dalam transaksi database MySQL/MariaDB menggunakan **`lockForUpdate()`**, dipadukan dengan **Temporary Hold 15 menit** yang dilepas otomatis oleh Laravel Queue / Scheduler berbasis Redis bila pembayaran Midtrans tidak diselesaikan sebelum `expires_at`.
- **Considered Options**: Optimistic locking saja (gagal di tengah checkout saat dua tamu memilih meja bersamaan); Menahan meja tanpa batas waktu sampai webhook tiba (mengunci inventaris meja pada checkout yang ditinggalkan).
- **Consequences**: MariaDB/MySQL menjadi single source of truth untuk slot locks; Redis queue worker dan Laravel scheduler harus berjalan kontinu di produksi; seluruh copy kebijakan UI mengikuti durasi 15 menit (`DG-2`).

### ADR-0003: Hybrid Guest Booking with Sanctum Auth
- **Status**: Accepted *(Locked by Owner via `DG-3` — Opsi A)*
- **Decision**: Tamu dapat menyelesaikan reservasi dan mengelolanya (lookup, e-ticket, reschedule, cancel) sebagai **Guest** tanpa login menggunakan kode booking + verifikasi email/WhatsApp, disertai opsi login **Customer** (mendukung `identifier` Email/WhatsApp, `whatsapp_number`, dan OTP 6-digit penuh di balik `OtpDeliveryChannelInterface` — v1 via Email Mailpit/SMTP, WhatsApp siap plug-in via `.env`). **Laravel Sanctum** mengamankan sesi **Admin / Staff** (wajib) dan sesi **Customer** (opsional) secara terisolasi (`adminSession` vs `clientSession`).
- **Considered Options**: Wajib registrasi sebelum booking (meningkatkan drop-off checkout); Pure guest-only tanpa akun customer (menghalangi tamu berulang melihat riwayat dan preferensi); Menghapus layar OTP `.figcraft` (mengurangi paritas desain & menghambat migrasi WhatsApp di masa depan).
- **Consequences**: Endpoint self-service guest (`POST /api/v1/reservations/lookup` → menerbitkan short-lived `guest_access_token`; `GET /reservations/{code}`, `cancel-preview`, `cancel`, `reschedule` memvalidasi `contact` atau `guest_access_token`) serta endpoint OTP wajib menerapkan rate limiting ketat (`429 RATE_LIMITED`) dan Redis TTL 5 menit untuk mencegah enumerasi maupun brute force.

### ADR-0004: Polling over WebSockets for Live Floor Map
- **Status**: Accepted
- **Decision**: Ketersediaan meja pada Interactive 2D Floor Map menggunakan **TanStack Query polling dengan interval 10 detik** (`refetchInterval: 10_000`, `refetchIntervalInBackground: false`) dipadukan dengan **optimistic updates** pada mutasi status admin (bookings, stok menu, voucher), alih-alih server WebSocket terpisah (Laravel Reverb/Pusher).
- **Considered Options**: Laravel Reverb WebSockets (menambah container stateful, aturan upgrade proxy Nginx, dan kompleksitas manajemen koneksi di EC2).
- **Consequences**: Perubahan status meja oleh pengguna/staf lain dapat membutuhkan waktu hingga 10 detik untuk tersinkronisasi tanpa refresh manual; konflik pilihan saat polling ditangani dengan banner peringatan dan reset pilihan meja.

### ADR-0005: Coordinate-Based SVG Floor Map over Drag-and-Drop Builder
- **Status**: Accepted *(Updated per `DG-4` Locked)*
- **Decision**: Denah 2D interaktif merender zona dan meja yang telah di-seed pada kanvas SVG berdasarkan koordinat `pos_x`, `pos_y`, dan `shape` (`round`, `square`, `rectangle`). Drag-and-drop floor plan visual builder **dan Admin Table Coordinate CRUD** ditunda ke **Post-v1** sesuai keputusan `DG-4`.
- **Considered Options**: Drag-and-drop canvas builder penuh di Admin Dashboard (kompleksitas frontend tinggi dengan nilai rendah untuk rilis v1); Daftar kartu/grid biasa per area (menghilangkan konteks spasial meja jendela/pojok/VIP).
- **Consequences**: Pada v1, penyesuaian tata letak dan koordinat meja dilakukan melalui database migrations/seeders, sementara Admin Portal berfokus pada cakupan `.figcraft` `A0–A18` (termasuk pemilihan meja pada Walk-in Wizard `A8`).

---

## 8. Decision Gates Summary

Status terkini seluruh 6 Decision Gates: **6/6 Locked by Owner (`DG-1` s.d. `DG-6`)** + **Katalog Menu & Status `Sold Out` Per Cabang (Locked)**. Detail task terdampak, kontrak API final `/api/v1/*`, dan kewajiban implementasi tersedia di [`plan/README.md`](./plan/README.md#2-sorotan-utama-6-pre-implementation-decision-gates-dg-1-sd-dg-6), [`plan/backend/README.md`](./plan/backend/README.md), dan [`plan/references/frontend-dto-schemas.md`](./plan/references/frontend-dto-schemas.md#4-daftar-gap-inkonsistensi--risiko-status-keputusan-owner).

| Gate ID | Status | Topik | Keputusan Final (Locked by Owner) |
| :--- | :--- | :--- | :--- |
| **DG-1** | **Locked (Owner)** | Single Restaurant vs 3 Branches | Gunakan `branch_id` fleksibel di DTO dengan default `'senopati'`; tampilkan 3 cabang `.figcraft` (`Senopati`, `Kemang`, `PIK 2`) dengan visibilitas cabang dikontrol lewat feature flag. Katalog menu, status `Sold Out`, dan validasi voucher juga menyertakan `branch_id` per cabang. |
| **DG-2** | **Locked (Owner)** | Policy Hold, Cancel & Reschedule | Dikunci ke policy PRD/ADR-0002 — hold **15 menit**, batal gratis **≥ 24 jam** (`< 24 jam` fee **50%**), reschedule **H-24 max 1x**. Copy `M18f` & `E1` wajib disamakan via `constants.ts`. |
| **DG-3** | **Locked (Owner — Opsi A)** | Customer Auth OTP & `whatsapp_number` | Implementasi kontrak OTP 6-digit penuh (`/api/v1/auth/otp/send`, `/api/v1/auth/otp/verify`, `/api/v1/auth/password/reset-otp`, Redis TTL 5 menit, rate limit ketat) di balik `OtpDeliveryChannelInterface`; rilis v1 via **Email (Mailpit/SMTP)**, WhatsApp siap plug-in lewat `.env`. Tambahkan `whatsapp_number` & login `identifier` (Email/WA). |
| **DG-4** | **Locked (Owner)** | Cakupan Admin `.figcraft` vs PRD | Admin v1 mengikuti cakupan penuh `.figcraft` **`A0–A18`**; **Waitlist**, **Shift CRUD**, dan **Table Coordinate CRUD** dipindahkan ke **Post-v1 / Out of Scope v1**. |
| **DG-5** | **Locked (Owner)** | Label Kategori `Snack` vs `Sides` | Seragamkan slug `'snack'` & label UI **`Snack`** di Client (`M2`) dan Admin (`A13`); di backend disimpan sebagai kolom `varchar` yang divalidasi PHP Backed Enum `MenuCategory`. |
| **DG-6** | **Locked (Owner — Opsi A)** | Upgrade `scripts/generate-php-dto.mjs` & Named Schemas | Upgrade penuh `scripts/generate-php-dto.mjs` (resolve `$ref` ke `*Dto`, `nullable: true` → `?Type`, sorting parameter required sebelum optional, PHPDoc generics untuk Larastan/PHPStan, cleanup stale files) + wajibkan **named schema** untuk nested object penting (`ReservationTable`, `ReservationGuest`, `ReservationPricing`, `RevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, `TopPreorderedItem`, dll.). |
