# Referensi Kontrak API Final `/api/v1/*` & Kewajiban Implementasi Backend — Dine Space (DineBook)

> **Status Dokumen**: **Locked (Final Contract v1)** — Seluruh 6 Decision Gates (`DG-1` s.d. `DG-6`) & Katalog Per Cabang Terkunci · **24 Task Atomik** (`BE-0.1`/`BE-001` s.d. `BE-6.2` · `001-be-*` s.d. `024-be-*`, 7 Fase: `001`–`005` **Done**, `006`–`024` Pending)
> **Target Pembaca**: Bot `Backend` (Laravel 13 · PHP 8.3 · Modular Monolith)
> **Single Source of Truth DTO & Skema**: [`../references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md)
> **Master Roadmap & Matriks API**: [`../README.md`](../README.md) · [`../../PRD.md`](../../PRD.md)
> **Aturan Pencatatan Hasil (1-to-1)**: [`../../result/README.md`](../../result/README.md)

---

## 1. Ringkasan 6 Decision Gates Final (All Locked)

Seluruh 6 Decision Gates telah dikunci oleh Owner dan wajib menjadi acuan keras seluruh implementasi backend:

| Gate ID | Status | Keputusan Final Wajib di Backend | Task Backend Terdampak |
| :--- | :--- | :--- | :--- |
| **DG-1** | **Locked** | `branch_id` fleksibel di seluruh DTO, tabel, dan query dengan nilai default **`'senopati'`** (mendukung 3 cabang resmi: `senopati`, `kemang`, `pik2`); visibilitas cabang tambahan dikontrol via feature flag tanpa mengubah skema. | [`BE-0.1`](./001-be-feature-flags.md), [`BE-2.1`](./007-be-branch-module-multi-branch.md), [`BE-2.2`](./008-be-menu-domain-client-catalog.md), [`BE-2.3`](./009-be-admin-menu-stock-manager.md), [`BE-2.4`](./010-be-voucher-domain-client-validation.md), [`BE-2.5`](./011-be-admin-voucher-manager.md), [`BE-3.1`](./012-be-floor-plan-schema-availability.md), [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md), [`BE-4.4`](./017-be-admin-bookings-status-qr-checkin.md), [`BE-5.5`](./022-be-admin-dashboard-analytics.md), [`BE-6.1`](./023-be-dinebook-demo-seeder-postv1-guards.md) |
| **DG-2** | **Locked** | Policy PRD/ADR-0002: **temporary table hold 15 menit** (`lockForUpdate()` + Redis Queue/Scheduler auto-release), **batal gratis ≥ 24 jam** (`cancellation_fee_percent = 0`), **`< 24 jam` fee 50%**, **reschedule H-24 max 1x** (`max_reschedules = 1`). Pembayaran **Midtrans** (11 kanal) + webhook `POST /api/v1/payments/midtrans/webhook` dengan verifikasi `signature_key` SHA-512 tanpa `auth:sanctum`. | [`BE-0.1`](./001-be-feature-flags.md), [`BE-3.2`](./013-be-floor-plan-pessimistic-hold-scheduler.md), [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md), [`BE-4.3`](./016-be-reservation-cancel-refund-reschedule.md), [`BE-5.1`](./018-be-payment-midtrans-charge-status.md), [`BE-5.2`](./019-be-payment-midtrans-webhook-idempotency.md) |
| **DG-3** | **Locked (Opsi A)** | Kontrak OTP 6-digit penuh (`POST /api/v1/auth/otp/send`, `POST /api/v1/auth/otp/verify`, `POST /api/v1/auth/password/reset-otp`, Redis TTL **5 menit**, rate limit ketat) di balik **`OtpDeliveryChannelInterface`**. Rilis v1 dikirim via **Email (Mailpit/SMTP)**; WhatsApp siap plug-in lewat `.env` (`featureEnabled('whatsapp_otp')`). Tambahkan kolom `whatsapp_number` pada user & dukung login `identifier` (Email atau WhatsApp). | [`BE-0.1`](./001-be-feature-flags.md), [`BE-0.4`](./004-be-rbac-roles-portal-isolation-middleware.md), [`BE-1.1`](./005-be-auth-refactor-envelope-snake-case-identifier.md), [`BE-1.2`](./006-be-auth-otp-email-first-whatsapp-plugin.md), [`BE-5.3`](./020-be-profile-dietary-staff-profile.md) |
| **DG-4** | **Locked** | Cakupan Admin v1 mengikuti penuh `.figcraft` **`A0–A18`** (Dashboard Analytics, Bookings Management, Walk-in, QR Check-in, Menu & Stock Manager, Voucher Manager, Staff Profile read-only shift). **Waitlist**, **Shift CRUD**, dan **Table Coordinate CRUD** berada di **Post-v1** di balik feature flags default `false`. | [`BE-0.1`](./001-be-feature-flags.md), [`BE-2.3`](./009-be-admin-menu-stock-manager.md), [`BE-2.5`](./011-be-admin-voucher-manager.md), [`BE-3.1`](./012-be-floor-plan-schema-availability.md), [`BE-4.4`](./017-be-admin-bookings-status-qr-checkin.md), [`BE-5.3`](./020-be-profile-dietary-staff-profile.md), [`BE-5.5`](./022-be-admin-dashboard-analytics.md), [`BE-6.1`](./023-be-dinebook-demo-seeder-postv1-guards.md) |
| **DG-5** | **Locked** | Kategori menu diseragamkan ke 5 slug: `wagyu`, `seafood`, `dessert`, `drinks`, **`snack`** (label UI `Snack` di Client & Admin). Di database disimpan sebagai kolom `varchar(32)` (bukan MySQL `ENUM`) yang divalidasi oleh PHP Backed Enum **`MenuCategory`**. | [`BE-2.2`](./008-be-menu-domain-client-catalog.md), [`BE-2.3`](./009-be-admin-menu-stock-manager.md), [`BE-6.1`](./023-be-dinebook-demo-seeder-postv1-guards.md) |
| **DG-6** | **Locked (Opsi A)** | Upgrade penuh **`scripts/generate-php-dto.mjs`** agar mampu men-generate PHP readonly DTO dari `shared/openapi.json` (resolve `$ref` → `*Dto`, `nullable: true` → `?Type`, sorting parameter required sebelum optional, PHPDoc generics Larastan/PHPStan Level 8, cleanup stale files) selaras dengan **named schema** untuk nested object penting. | [`BE-0.3`](./003-be-upgrade-php-dto-generator.md), [`BE-6.2`](./024-be-openapi-dto-parity-security-verify-gate.md) |
| **Per Cabang** | **Locked** | Katalog menu, status `Sold Out` (`is_available`), dan validasi voucher beroperasi **per cabang (`branch_id`)**: sertakan `branch_id` pada `MenuItem`, `MenuListQuery`, `UpsertMenuItemRequest`, `ToggleMenuStockRequest` (`PATCH /api/v1/admin/menu/{id}/stock`), dan `ValidateVoucherRequest`. | [`BE-2.1`](./007-be-branch-module-multi-branch.md), [`BE-2.2`](./008-be-menu-domain-client-catalog.md), [`BE-2.3`](./009-be-admin-menu-stock-manager.md), [`BE-2.4`](./010-be-voucher-domain-client-validation.md), [`BE-2.5`](./011-be-admin-voucher-manager.md) |

---

## 2. Standar Envelope `ApiResponse`, `snake_case`, & HTTP Exception Handler

### 2.1 Envelope `ApiResponse` (`backend/app/Modules/Core/Support/ApiResponse.php`)
Seluruh endpoint `/api/v1/*` — **termasuk seluruh controller modul `Auth` eksisting** (`backend/app/Modules/Auth/Infrastructure/Http/Controllers/AuthController.php`) — wajib menggunakan helper `ApiResponse` dengan payload **`snake_case`** penuh:

1. **Success (`ApiResponse::success` / `ApiResponse::created`)**:
   ```json
   {
     "status": "success",
     "message": "Success",
     "data": {}
   }
   ```
   - `POST /api/v1/auth/logout` wajib mengembalikan `ApiResponse::success(null, 'Logged out successfully')` (`data: null`).
   - `POST /api/v1/auth/login` dan `POST /api/v1/auth/register` wajib mengembalikan `AuthSessionResponse` berisi `token`, `type: "Bearer"`, `expires_in` (`int|null`), dan objek `user` (`AuthUser`).
   - `POST /api/v1/auth/register` **tidak mewajibkan** `password_confirmation` (validasi hanya `name`, `whatsapp_number`, `email`, `password`).
   - `GET /api/v1/auth/me` (dan objek `user` pada login/register) wajib menyertakan: `id`, `name`, `email`, `whatsapp_number`, `avatar_url`, `role` (`customer|host|staff|admin`), `staff_code`, `assigned_branch_id`, `current_shift`, `membership_tier`, `email_verified_at`.
2. **Paginated (`ApiResponse::paginated`)**:
   ```json
   {
     "status": "success",
     "message": "Data retrieved successfully",
     "data": [],
     "meta": { "current_page": 1, "last_page": 1, "per_page": 15, "total": 0, "from": null, "to": null },
     "links": { "first": null, "last": null, "prev": null, "next": null }
   }
   ```
   Selaras 100% dengan `PaginationMetaSchema` dan `PaginationLinksSchema` pada [`frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#a-commonschemats-locked).
3. **Error (`ApiResponse::error`) — `errors` Wajib JSON Object `{}`**:
   - Pada `ApiResponse::error()` (dan seluruh exception renderer), apabila `$errors` kosong (`[]`), wajib di-cast menjadi `new \stdClass()` sehingga terserialisasi sebagai JSON object `{}` (bukan JSON array `[]`).
   - Contoh valid:
     ```json
     {
       "status": "error",
       "error_code": "UNAUTHORIZED",
       "message": "Unauthenticated.",
       "errors": {}
     }
     ```

### 2.2 Global Exception Handling (`backend/bootstrap/app.php` & `ErrorCode.php`)
Tambahkan case `RATE_LIMITED = 'RATE_LIMITED'` pada `backend/app/Modules/Core/Enums/ErrorCode.php` dan pastikan `backend/bootstrap/app.php` menangkap seluruh exception untuk request `/api/*` atau `expectsJson()` dalam format `ApiErrorSchema` (dengan `errors: new \stdClass()` bila kosong):

| HTTP Status | Exception Laravel / Symfony | `error_code` | Catatan |
| :--- | :--- | :--- | :--- |
| **401** | `Illuminate\Auth\AuthenticationException` | `UNAUTHORIZED` | Memicu handler session expired (`AE5`) di Admin Portal FE. |
| **403** | `Illuminate\Auth\Access\AuthorizationException` / `AccessDeniedHttpException` | `FORBIDDEN` | Termasuk penolakan non-staff pada `/api/v1/admin/*` dan `source: 'walk_in'`. |
| **404** | `ModelNotFoundException` / `NotFoundHttpException` | `RESOURCE_NOT_FOUND` | Cast `errors` → `{}`. |
| **422** | `Illuminate\Validation\ValidationException` | `VALIDATION_ERROR` | `errors` berisi map `field => string[]`. |
| **429** | `Illuminate\Http\Exceptions\ThrottleRequestsException` | `RATE_LIMITED` | Wajib aktif ketat pada OTP, Login, & Guest Lookup. |
| **500** | `Throwable` fallback (non-HTTP / unexpected) | `INTERNAL_ERROR` | Jangan bocorkan stack trace/secret pada `APP_DEBUG=false`. |

---

## 3. Kewajiban Implementasi per Modul & Keamanan Kontrak

### 3.1 Modul `Auth` & `OtpDeliveryChannelInterface` (`DG-3` Locked — Opsi A)
- Perbarui `LoginRequest`, `LoginAction`, `RegisterRequest`, `RegisterUserAction`, `AuthController`, `UserResponseDTO`, dan `SessionTokenDTO`:
  - `POST /api/v1/auth/login` menerima `identifier` (email atau nomor WhatsApp yang dinormalisasi) **atau** `email` (kompatibel untuk Staff Login `A0` & Customer Login `M7`) + `password`.
  - `POST /api/v1/auth/register` menerima `name`, `whatsapp_number`, `email`, `password` (tanpa kewajiban `password_confirmation`) dan menetapkan role default `'customer'`.
- Bangun abstraksi **`App\Modules\Auth\Application\Contracts\OtpDeliveryChannelInterface`** (mis. `send(string $recipient, string $otpCode, string $purpose, int $ttlMinutes): void`):
  - Binding default v1 melalui konfigurasi `.env` (mis. `OTP_DELIVERY_CHANNEL=email`) → **`EmailOtpDeliveryChannel`** menggunakan Laravel Mailer (Mailpit di local, SMTP di staging/production).
  - Siapkan driver/stub konfigurasi untuk **`WhatsAppOtpDeliveryChannel`** agar plug-in ke provider WhatsApp di masa depan cukup lewat `.env` & service provider binding tanpa mengubah kontrak API.
- Implementasikan 3 endpoint OTP 6-digit:
  - `POST /api/v1/auth/otp/send` (`SendOtpRequest`: `identifier`, `purpose: 'reset_password' | 'verify_phone'`) → simpan hash OTP 6-digit di **Redis** dengan **TTL 5 menit**, terapkan rate limit ketat (mis. cooldown resend & max attempts per identifier/IP → `429 RATE_LIMITED`).
  - `POST /api/v1/auth/otp/verify` (`VerifyOtpRequest`: `identifier`, `otp_code`, `purpose`) → verifikasi OTP dari Redis, batasi percobaan gagal, hapus OTP setelah sukses (single-use), dan kembalikan `VerifyOtpResponse` (`verified: true`, `reset_token` short-lived untuk `purpose === 'reset_password'`).
  - `POST /api/v1/auth/password/reset-otp` (`ResetPasswordWithOtpRequest`: `reset_token`, `password`, `password_confirmation`) → validasi `reset_token` di Redis, update password ter-hash, dan revoke token reset.

### 3.2 Modul `Menu`, `Branch`, & `Voucher` (`DG-1`, `DG-5`, Per Cabang Locked)
- **`MenuCategory` Backed Enum**:
  - Buat PHP Backed Enum `MenuCategory: string` dengan tepat 5 case: `'wagyu'`, `'seafood'`, `'dessert'`, `'drinks'`, `'snack'`.
  - Kolom database `category` bertipe `VARCHAR(32)` (bukan SQL `ENUM`) dan divalidasi menggunakan `Rule::enum(MenuCategory::class)`.
- **Per Cabang (`branch_id`)**:
  - `GET /api/v1/menu` menerima `branch_id` (default `'senopati'`), `search`, `category`, `only_available`, `is_signature`.
  - `MenuItem` selalu mengembalikan `branch_id` dan status `is_available` (`Sold Out`) sesuai cabang tersebut.
  - Endpoint Admin:
    - `GET /api/v1/admin/menu`, `POST /api/v1/admin/menu`, **`PUT /api/v1/admin/menu/{id}`** (`UpsertMenuItemRequest` menyertakan `branch_id`, default `'senopati'`).
    - **`PATCH /api/v1/admin/menu/{id}/stock`** menerima `ToggleMenuStockRequest` (`{ branch_id, is_available }`).
    - `GET /api/v1/admin/vouchers`, `POST /api/v1/admin/vouchers`, **`PUT /api/v1/admin/vouchers/{id}`** (`UpsertVoucherRequest`).
    - **`PATCH /api/v1/admin/vouchers/{id}/toggle`** menerima `ToggleVoucherActiveRequest` (`{ is_active: boolean }`).
  - `POST /api/v1/vouchers/validate` menerima `ValidateVoucherRequest` (`code`, `branch_id`, `subtotal`, `booking_type`) dan menghitung diskon secara deterministik (`percentage` + cap `max_discount`, `fixed`, `min_spend`, `applies_to`, `target_guest`, `valid_until`, `usage_quota`).

### 3.3 Modul `FloorPlan` & `Reservation` (Keamanan Guest Self-Service & Walk-In)
- **Koordinat Floor Plan**: `pos_x` (`0..718`) dan `pos_y` (`0..300`) dikunci sebagai **koordinat absolut SVG `viewBox="0 0 718 300"`** (bukan persentase).
- **Status Kanonik Reservasi**: Gunakan persis 7 enum status di DB, BE, dan FE: `pending_payment`, **`upcoming`** (bukan `'confirmed'`), `seated`, `completed`, `no_show`, `cancelled`, `expired`.
- **Pessimistic Locking & Hold 15 Menit (`DG-2` / ADR-0002)**:
  - `POST /api/v1/floor-plan/holds` dan `POST /api/v1/reservations` dibungkus DB transaction dengan `lockForUpdate()`; hold berdurasi **15 menit** (`expires_at`) dengan job auto-release di Redis Queue/Scheduler.
- **Keamanan Guest Self-Service (`contact` / `guest_access_token`)**:
  - `POST /api/v1/reservations/lookup` memvalidasi kecocokan `booking_code` + `contact` (email atau WhatsApp yang dinormalisasi), dilindungi rate limit ketat, dan mengembalikan `GuestLookupResponse` berisi `reservation` (`ReservationDetail`), `guest_access_token` (short-lived signed/opaque token di Redis, mis. TTL 30–60 menit), dan `guest_access_expires_at`.
  - Endpoint berikut **wajib** memverifikasi kepemilikan (sesi Customer pemilik reservasi **atau** header `X-Guest-Access-Token` valid **atau** parameter `contact` / `guest_access_token` yang cocok dengan reservasi):
    - `GET /api/v1/reservations/{code}`
    - `GET /api/v1/reservations/{code}/cancel-preview`
    - `POST /api/v1/reservations/{code}/cancel`
    - `PATCH /api/v1/reservations/{code}/reschedule`
  - Tanpa salah satu bukti kepemilikan tersebut, backend wajib menolak dengan `401 UNAUTHORIZED` atau `403 FORBIDDEN`.
- **Keamanan Walk-In (`source: 'walk_in'`)**:
  - Pada `POST /api/v1/reservations`, apabila payload mengandung `source: 'walk_in'` tetapi pemanggil bukan staf terautentikasi ber-role `admin|staff|host`, backend **wajib menolak dengan `403 FORBIDDEN`** (atau pisahkan pembuatan walk-in ke `POST /api/v1/admin/bookings` di balik middleware auth + role staf, dengan `POST /api/v1/reservations` memaksa `source = 'online'` untuk publik/customer).

### 3.4 Modul `Payment` & Midtrans Webhook
- `POST /api/v1/payments` membuat transaksi Midtrans untuk 11 kanal (`PaymentChannelEnum`) dan mengembalikan `PaymentInstructionResponse`.
- `GET /api/v1/payments/{id}/status` mengembalikan **`PaymentStatusResponse`** (`payment_id`, `reservation_id`, `booking_code`, `order_id`, `status`, `reservation_status`, `amount`, `paid_at`, `expires_at`, `updated_at`).
- **`POST /api/v1/payments/midtrans/webhook`**:
  - Didaftarkan di luar middleware `auth:sanctum` dan bebas CSRF (route API murni).
  - Wajib memverifikasi `signature_key` menggunakan `hash('sha512', $orderId . $statusCode . $grossAmount . config('services.midtrans.server_key'))` dengan `hash_equals()`.
  - Bersifat **idempotent** (notifikasi duplikat tidak memicu transisi ganda atau refund/hold corrupt) dan memperbarui `payment_status` & `reservation.status` (`pending_payment` → `upcoming` saat `settlement`/`capture`, atau `expired`/`cancelled` saat gagal/kedaluwarsa).

### 3.5 Modul `Profile` & `Analytics`
- **`Profile`**:
  - `GET /api/v1/profile` mengembalikan **`CustomerProfileResponse`** (termasuk `birthday`, `avatar_url`, `whatsapp_number`, `membership_tier`, `dietary_tags`, `dietary_notes`).
  - `PATCH /api/v1/profile` bersifat **partial update** (`name?`, `email?`, `whatsapp_number?`, `birthday?`, `avatar_url?` nullable).
  - `dietary_tags` diseragamkan ke enum `snake_case` (`DietaryTagEnum`: `halal`, `no_garlic`, `less_spicy`, `birthday`, `no_peanuts`, `baby_chair`, `vegetarian`, `gluten_free`, `dairy_free`, `no_seafood`) baik di `Profile` maupun `Reservation`.
- **`Analytics`**:
  - `GET /api/v1/admin/analytics/dashboard` (`?branch_id=&month=YYYY-MM&week_of_month=1..5`) menerapkan definisi deterministik `week_of_month` berbasis hari kalender bulan tersebut:
    - `1` = tanggal **1–7**
    - `2` = tanggal **8–14**
    - `3` = tanggal **15–21**
    - `4` = tanggal **22–28**
    - `5` = tanggal **29–31** (atau sampai akhir bulan berjalan)

### 3.6 Modul `Core` / Config & Feature Flags (`GET /api/v1/config` — Sudah Ada)
- **Status Implementasi**: **Sudah Ada** di branch `Fairuz-DevCode/feat-backend-feature-flag` (commit `b1ab6ba`) — lihat detail di [`001-be-feature-flags.md`](./001-be-feature-flags.md) & [`../../result/backend/001-be-feature-flags.md`](../../result/backend/001-be-feature-flags.md).
- **Endpoint**: `GET /api/v1/config` (`ConfigController`), bersifat **publik** (tanpa `auth:sanctum`), dilindungi middleware `throttle:api`, memakai envelope `ApiResponse::success()` dan `snake_case`.
- **Response `200 OK`**:
  ```json
  {
    "status": "success",
    "message": "Configuration retrieved successfully",
    "data": {
      "features": {
        "whatsapp_otp": false,
        "waitlist": false,
        "shift_crud": false,
        "table_coordinate_crud": false
      }
    }
  }
  ```
- **Error Codes**: `429 Too Many Requests`, `405 Method Not Allowed`, `500 Internal Server Error`.
- **Konfigurasi & Helper**: `backend/config/features.php`, service `App\Support\FeatureFlag` (`enabled` & `all`), global helper `featureEnabled(string $key): bool`, serta 4 env default `false` di `backend/.env.example` (`FEATURE_WHATSAPP_OTP`, `FEATURE_WAITLIST`, `FEATURE_SHIFT_CRUD`, `FEATURE_TABLE_COORDINATE_CRUD`).

---

## 4. Upgrade Wajib `scripts/generate-php-dto.mjs` (`DG-6` Locked — Opsi A)

Bot `Backend` bertanggung jawab meng-upgrade `scripts/generate-php-dto.mjs` sebelum menjalankan `make generate-dto` terhadap `shared/openapi.json` hasil `FE-1.4`:

1. **Resolve `$ref` → `*Dto`**: properti berbentuk `{ "$ref": "#/components/schemas/ReservationTable" }` dipetakan ke type hint `ReservationTableDto` (termasuk di dalam `items: { "$ref": ... }` pada array).
2. **Dukungan `nullable: true`**: properti dengan `nullable: true` (baik top-level maupun hasil kombinasi `$ref`) menghasilkan `?Type` pada PHP 8.3.
3. **Sorting Parameter Konstruktor**: urutkan seluruh parameter **required (tanpa default)** sebelum parameter **optional (`= null`)** agar valid di PHP 8.3 (mencegah deprecation/syntax error parameter required setelah optional).
4. **PHPDoc Generics untuk Larastan/PHPStan**: tulis anotasi `@param array<int, DailyRevenuePointDto> $daily_revenue`, `@param array<int, string> $allergens`, `@param array<string, array<int, string>> $errors`, dsb. agar `make phpstan` lulus tanpa error.
5. **Cleanup Stale Files**: sebelum/sesudah menulis file di `backend/app/DTOs/Generated/`, hapus file `*Dto.php` lama yang skemanya tidak lagi ada di `shared/openapi.json`.
6. **Named Nested Schemas**: kontrak `shared/openapi.json` sudah menamakan seluruh nested object penting (`ReservationTable`, `ReservationGuest`, `ReservationPricing`, `RevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, `TopPreorderedItem`, `PaginationMeta`, `PaginationLinks`, dll.) sehingga setiap nested object ter-generate menjadi `readonly class <Name>Dto` yang strongly typed.

---

## 5. Quality Gates Wajib Backend

Sebelum mengirimkan laporan penyelesaian task/fase ke bot `Docs` (untuk dicatat 1-to-1 ke `docs/result/backend/`):
- `make generate-dto` berjalan sukses tanpa error dan seluruh DTO hasil generate valid di PHP 8.3.
- `make phpstan` (Larastan/PHPStan) lulus 0 error.
- `make pint` (Laravel Pint) lulus 0 formatting diff.
- `make test` (PHPUnit feature & unit tests — mencakup double-booking concurrency lock, OTP Redis TTL & rate limit, Midtrans signature verification, guest `guest_access_token` guard, dan walk-in role guard) lulus 100%.

---

## 6. Roadmap 7 Fase & Indeks Lengkap 24 Task Backend (`001-be-*` s.d. `024-be-*`)

### 6.1 Diagram Alur Ketergantungan 7 Fase Backend (Fase 0–6)

```text
Fase 0 (Feature Flags, Core Envelope/Exceptions, PHP DTO Generator, RBAC)   [001–004]
  ├── Fase 1 (Auth Refactor snake_case/identifier & OTP Email-First)        [005–006]
  └── Fase 2 (Master & Catalog Multi-Branch: Branch, Menu, Voucher)         [007–011]
        └── Fase 3 (Floor Plan SVG Availability & Pessimistic Hold 15m)     [012–013]
              └── Fase 4 (Reservation Core, Self-Service & Admin Bookings)  [014–017]
                    └── Fase 5 (Midtrans Payment/Webhook, Profile, S3, BI)  [018–022]
                          └── Fase 6 (Demo Seeder, DTO Parity & Final Gate) [023–024]
```

#### Gelombang Eksekusi Paralel Internal Backend
| Gelombang | Task Backend yang Bisa Paralel | Prasyarat |
| :--- | :--- | :--- |
| **Gelombang 0** | `BE-0.1` *(Done)* ∥ `BE-0.2` *(Done)* ∥ `BE-0.3` *(Done)* → lalu `BE-0.4` *(Done)* | Selesai seluruhnya (`001`–`004` **Done**) |
| **Gelombang 1** | `BE-1.1` *(Done)* → `BE-1.2` ∥ `BE-2.1` → (`BE-2.2` ∥ `BE-2.4`) | Gelombang 0 selesai (`BE-1.2` & `BE-2.1` siap berjalan) |
| **Gelombang 2** | `BE-2.3` ∥ `BE-2.5` ∥ (`BE-3.1` → `BE-3.2`) ∥ `BE-5.3` ∥ `BE-5.4` | `BE-0.4`, `BE-1.1`, `BE-2.1`/`BE-2.2`/`BE-2.4` selesai |
| **Gelombang 3** | `BE-4.1` → (`BE-4.2` → `BE-4.3`) ∥ `BE-4.4` | `BE-2.2`, `BE-2.4`, `BE-3.2` selesai |
| **Gelombang 4** | `BE-5.1` → `BE-5.2` → `BE-5.5` | `BE-4.1`, `BE-4.2`, `BE-4.4` selesai |
| **Gelombang 5** | `BE-6.1` → `BE-6.2` | Seluruh modul domain selesai |

### 6.2 Indeks Task Eksekusi Backend (Plan ↔ Result 1-to-1)

| No | Task ID | File Plan (`docs/plan/backend/`) | Judul Task | Fase / Gelombang | Dependensi Task | Dependensi Lintas Bot / Gate | Status | Pasangan Result (`docs/result/backend/`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 001 | `BE-0.1` (`BE-001`) | [`001-be-feature-flags.md`](./001-be-feature-flags.md) | Feature Flag Level 1 & Endpoint `GET /api/v1/config` | Fase 0 (Gelombang 0) | — | `DG-1`, `DG-2`, `DG-3`, `DG-4` · `Frontend` (konsumsi `/config`) | **Done** *(commit `b1ab6ba`)* | [`docs/result/backend/001-be-feature-flags.md`](../../result/backend/001-be-feature-flags.md) |
| 002 | `BE-0.2` | [`002-be-api-response-exceptions-hardening.md`](./002-be-api-response-exceptions-hardening.md) | Perbaikan Envelope `errors: {}`, Exception Renderers `401/403/429/500` & Cleanup `config/modules.php` | Fase 0 (Gelombang 0) | — | `Frontend` (`FE-0.4` `ApiResponse` & `ApiErrorSchema`) | **Done** *(commit `872f05d`)* | [`docs/result/backend/002-be-api-response-exceptions-hardening.md`](../../result/backend/002-be-api-response-exceptions-hardening.md) |
| 003 | `BE-0.3` | [`003-be-upgrade-php-dto-generator.md`](./003-be-upgrade-php-dto-generator.md) | Upgrade Penuh `scripts/generate-php-dto.mjs` (`$ref`, `nullable`, Sorting, Larastan PHPDoc & Stale Cleanup) | Fase 0 (Gelombang 0) | — | **`DG-6`**, `Frontend` (`FE-1.3`/`FE-1.4` named schemas) | **Done** *(commit `753ba20`)* | [`docs/result/backend/003-be-upgrade-php-dto-generator.md`](../../result/backend/003-be-upgrade-php-dto-generator.md) |
| 004 | `BE-0.4` | [`004-be-rbac-roles-portal-isolation-middleware.md`](./004-be-rbac-roles-portal-isolation-middleware.md) | Ekstensi Skema `users`, Role RBAC (`customer`/`host`/`staff`/`admin`) & Middleware Isolasi Portal | Fase 0 (Gelombang 0) | [`BE-0.2`](./002-be-api-response-exceptions-hardening.md) | **`DG-3`**, **`DG-4`** | **Done** *(commit `8c1a909`)* | [`docs/result/backend/004-be-rbac-roles-portal-isolation-middleware.md`](../../result/backend/004-be-rbac-roles-portal-isolation-middleware.md) |
| 005 | `BE-1.1` | [`005-be-auth-refactor-envelope-snake-case-identifier.md`](./005-be-auth-refactor-envelope-snake-case-identifier.md) | Refactor `AuthController` ke `ApiResponse`, Perbaikan `UserResponseDTO` `snake_case` & Login `identifier` | Fase 1 (Gelombang 1) | [`BE-0.2`](./002-be-api-response-exceptions-hardening.md), [`BE-0.4`](./004-be-rbac-roles-portal-isolation-middleware.md) | **`DG-3`**, `Frontend` (`FE-5.3`, `FE-6.1`) | **Done** *(commit `276af59`)* | [`docs/result/backend/005-be-auth-refactor-envelope-snake-case-identifier.md`](../../result/backend/005-be-auth-refactor-envelope-snake-case-identifier.md) |
| 006 | `BE-1.2` | [`006-be-auth-otp-email-first-whatsapp-plugin.md`](./006-be-auth-otp-email-first-whatsapp-plugin.md) | Auth OTP 6-Digit Email-First (`OtpDeliveryChannelInterface`) & Plug-in WhatsApp | Fase 1 (Gelombang 1) | [`BE-0.1`](./001-be-feature-flags.md), [`BE-1.1`](./005-be-auth-refactor-envelope-snake-case-identifier.md) | **`DG-3`**, `Frontend` (`FE-5.3`) | Pending | `docs/result/backend/006-be-auth-otp-email-first-whatsapp-plugin.md` |
| 007 | `BE-2.1` | [`007-be-branch-module-multi-branch.md`](./007-be-branch-module-multi-branch.md) | Modul `Branch` Multi-Cabang (`senopati`, `kemang`, `pik2`) & `GET /api/v1/branches` | Fase 2 (Gelombang 1) | [`BE-0.1`](./001-be-feature-flags.md), [`BE-0.2`](./002-be-api-response-exceptions-hardening.md) | **`DG-1`**, `Frontend` (`FE-4.1`) | Pending | `docs/result/backend/007-be-branch-module-multi-branch.md` |
| 008 | `BE-2.2` | [`008-be-menu-domain-client-catalog.md`](./008-be-menu-domain-client-catalog.md) | Modul `Menu` Client Catalog (`MenuCategory` Backed Enum `snack` & `GET /api/v1/menu*`) | Fase 2 (Gelombang 1) | [`BE-2.1`](./007-be-branch-module-multi-branch.md) | **`DG-1`**, **`DG-5`**, `Frontend` (`FE-4.2`) | Pending | `docs/result/backend/008-be-menu-domain-client-catalog.md` |
| 009 | `BE-2.3` | [`009-be-admin-menu-stock-manager.md`](./009-be-admin-menu-stock-manager.md) | Admin Menu CRUD & Instant Stock Toggle per Cabang (`A13–A15`) | Fase 2 (Gelombang 2) | [`BE-0.4`](./004-be-rbac-roles-portal-isolation-middleware.md), [`BE-2.2`](./008-be-menu-domain-client-catalog.md) | **`DG-1`**, **`DG-4`**, **`DG-5`**, `Frontend` (`FE-6.6`) | Pending | `docs/result/backend/009-be-admin-menu-stock-manager.md` |
| 010 | `BE-2.4` | [`010-be-voucher-domain-client-validation.md`](./010-be-voucher-domain-client-validation.md) | Modul `Voucher` & Engine Validasi Diskon Deterministik (`GET /vouchers`, `POST /vouchers/validate`) | Fase 2 (Gelombang 1) | [`BE-2.1`](./007-be-branch-module-multi-branch.md) | **`DG-1`**, `Frontend` (`FE-4.3`) | Pending | `docs/result/backend/010-be-voucher-domain-client-validation.md` |
| 011 | `BE-2.5` | [`011-be-admin-voucher-manager.md`](./011-be-admin-voucher-manager.md) | Admin Voucher CRUD & Toggle Aktif (`A17–A18`) | Fase 2 (Gelombang 2) | [`BE-0.4`](./004-be-rbac-roles-portal-isolation-middleware.md), [`BE-2.4`](./010-be-voucher-domain-client-validation.md) | **`DG-1`**, **`DG-4`**, `Frontend` (`FE-6.6`) | Pending | `docs/result/backend/011-be-admin-voucher-manager.md` |
| 012 | `BE-3.1` | [`012-be-floor-plan-schema-availability.md`](./012-be-floor-plan-schema-availability.md) | Modul `FloorPlan` Multi-Branch (Area, Table Koordinat SVG & `GET /api/v1/floor-plan/availability`) | Fase 3 (Gelombang 2) | [`BE-0.1`](./001-be-feature-flags.md), [`BE-2.1`](./007-be-branch-module-multi-branch.md) | **`DG-1`**, **`DG-4`**, `ADR-0004/0005`, `Frontend` (`FE-4.4`) | Pending | `docs/result/backend/012-be-floor-plan-schema-availability.md` |
| 013 | `BE-3.2` | [`013-be-floor-plan-pessimistic-hold-scheduler.md`](./013-be-floor-plan-pessimistic-hold-scheduler.md) | Temporary Table Hold 15 Menit (`lockForUpdate()`) & Auto-Release Queue/Scheduler | Fase 3 (Gelombang 2) | [`BE-3.1`](./012-be-floor-plan-schema-availability.md) | **`DG-2`**, `ADR-0002`, `Frontend` (`FE-4.5`) | Pending | `docs/result/backend/013-be-floor-plan-pessimistic-hold-scheduler.md` |
| 014 | `BE-4.1` | [`014-be-reservation-core-creation-walkin-authz.md`](./014-be-reservation-core-creation-walkin-authz.md) | Modul `Reservation` Core Creation, Pricing Engine, `guest_access_token` & Otorisasi `walk_in` | Fase 4 (Gelombang 3) | [`BE-0.4`](./004-be-rbac-roles-portal-isolation-middleware.md), [`BE-2.2`](./008-be-menu-domain-client-catalog.md), [`BE-2.4`](./010-be-voucher-domain-client-validation.md), [`BE-3.2`](./013-be-floor-plan-pessimistic-hold-scheduler.md) | **`DG-1`**, **`DG-2`**, `ADR-0002/0003`, `Frontend` (`FE-4.5`, `FE-6.4`) | Pending | `docs/result/backend/014-be-reservation-core-creation-walkin-authz.md` |
| 015 | `BE-4.2` | [`015-be-reservation-history-guest-lookup-access-token.md`](./015-be-reservation-history-guest-lookup-access-token.md) | Riwayat Customer (`GET /reservations`), Guest Lookup (`POST /reservations/lookup`) & Detail | Fase 4 (Gelombang 3) | [`BE-1.1`](./005-be-auth-refactor-envelope-snake-case-identifier.md), [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md) | `ADR-0003`, `Frontend` (`FE-5.2`, `FE-5.4`) | Pending | `docs/result/backend/015-be-reservation-history-guest-lookup-access-token.md` |
| 016 | `BE-4.3` | [`016-be-reservation-cancel-refund-reschedule.md`](./016-be-reservation-cancel-refund-reschedule.md) | Self-Service Cancel/Refund Preview & Reschedule H-24 Max 1x | Fase 4 (Gelombang 3) | [`BE-4.2`](./015-be-reservation-history-guest-lookup-access-token.md) | **`DG-2`**, `Frontend` (`FE-5.4`) | Pending | `docs/result/backend/016-be-reservation-cancel-refund-reschedule.md` |
| 017 | `BE-4.4` | [`017-be-admin-bookings-status-qr-checkin.md`](./017-be-admin-bookings-status-qr-checkin.md) | Admin Bookings Management, State Machine Status (`A2–A4`) & QR Ticket Check-In (`A12`) | Fase 4 (Gelombang 3) | [`BE-0.4`](./004-be-rbac-roles-portal-isolation-middleware.md), [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md) | **`DG-1`**, **`DG-4`**, `Frontend` (`FE-6.3`, `FE-6.5`) | Pending | `docs/result/backend/017-be-admin-bookings-status-qr-checkin.md` |
| 018 | `BE-5.1` | [`018-be-payment-midtrans-charge-status.md`](./018-be-payment-midtrans-charge-status.md) | Modul `Payment` & Midtrans Core/Snap Charge (`POST /payments`, `GET /payments/:id/status`) | Fase 5 (Gelombang 4) | [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md), [`BE-4.2`](./015-be-reservation-history-guest-lookup-access-token.md) | **`DG-2`**, `Frontend` (`FE-5.1`, `FE-6.4`) | Pending | `docs/result/backend/018-be-payment-midtrans-charge-status.md` |
| 019 | `BE-5.2` | [`019-be-payment-midtrans-webhook-idempotency.md`](./019-be-payment-midtrans-webhook-idempotency.md) | Webhook Midtrans (`POST /api/v1/payments/midtrans/webhook`) dengan Verifikasi `signature_key` & Idempotency | Fase 5 (Gelombang 4) | [`BE-5.1`](./018-be-payment-midtrans-charge-status.md) | **`DG-2`**, `Testing` (`E2E-1`/`E2E-2`) | Pending | `docs/result/backend/019-be-payment-midtrans-webhook-idempotency.md` |
| 020 | `BE-5.3` | [`020-be-profile-dietary-staff-profile.md`](./020-be-profile-dietary-staff-profile.md) | Modul `Profile` (Customer Profile, Dietary Preferences & Staff Profile Read-Only Shift) | Fase 5 (Gelombang 2) | [`BE-1.1`](./005-be-auth-refactor-envelope-snake-case-identifier.md) | **`DG-3`**, **`DG-4`**, `Frontend` (`FE-5.5`, `FE-6.1`) | Pending | `docs/result/backend/020-be-profile-dietary-staff-profile.md` |
| 021 | `BE-5.4` | [`021-be-media-presigned-s3-upload.md`](./021-be-media-presigned-s3-upload.md) | AWS S3 Presigned Upload (`POST /api/v1/media/presign`) & Local Fallback | Fase 5 (Gelombang 2) | [`BE-0.4`](./004-be-rbac-roles-portal-isolation-middleware.md), [`BE-1.1`](./005-be-auth-refactor-envelope-snake-case-identifier.md) | `Frontend` (`FE-5.5`, `FE-6.1`, `FE-6.6`), `Deploy` (S3 env) | Pending | `docs/result/backend/021-be-media-presigned-s3-upload.md` |
| 022 | `BE-5.5` | [`022-be-admin-dashboard-analytics.md`](./022-be-admin-dashboard-analytics.md) | Modul `Analytics` Admin Dashboard (`GET /api/v1/admin/analytics/dashboard`) | Fase 5 (Gelombang 4) | [`BE-4.4`](./017-be-admin-bookings-status-qr-checkin.md), [`BE-5.2`](./019-be-payment-midtrans-webhook-idempotency.md) | **`DG-1`**, **`DG-4`**, `Frontend` (`FE-6.2`) | Pending | `docs/result/backend/022-be-admin-dashboard-analytics.md` |
| 023 | `BE-6.1` | [`023-be-dinebook-demo-seeder-postv1-guards.md`](./023-be-dinebook-demo-seeder-postv1-guards.md) | DineBook Realistic Demo Seeder (3 Cabang, Floor Plan, Menu, Voucher, Users) & Post-v1 Guards | Fase 6 (Gelombang 5) | [`BE-2.3`](./009-be-admin-menu-stock-manager.md), [`BE-2.5`](./011-be-admin-voucher-manager.md), [`BE-3.1`](./012-be-floor-plan-schema-availability.md), [`BE-4.1`](./014-be-reservation-core-creation-walkin-authz.md), [`BE-5.2`](./019-be-payment-midtrans-webhook-idempotency.md) | **`DG-1`**, **`DG-4`**, **`DG-5`**, `Testing` (E2E seed) | Pending | `docs/result/backend/023-be-dinebook-demo-seeder-postv1-guards.md` |
| 024 | `BE-6.2` | [`024-be-openapi-dto-parity-security-verify-gate.md`](./024-be-openapi-dto-parity-security-verify-gate.md) | Sinkronisasi `make generate-dto`, Audit Security/Concurrency & Quality Gate Final (`test`/`phpstan`/`pint`) | Fase 6 (Gelombang 5) | [`BE-0.3`](./003-be-upgrade-php-dto-generator.md), [`BE-5.3`](./020-be-profile-dietary-staff-profile.md), [`BE-5.4`](./021-be-media-presigned-s3-upload.md), [`BE-5.5`](./022-be-admin-dashboard-analytics.md), [`BE-6.1`](./023-be-dinebook-demo-seeder-postv1-guards.md) | **`DG-6`**, `Frontend` (live API switch), `Testing` (`E2E-1..5`), `Docs` | Pending | `docs/result/backend/024-be-openapi-dto-parity-security-verify-gate.md` |

---

## 7. Pemetaan Matriks Endpoint `/api/v1/*` → Task Backend

| Domain | Endpoint (`/api/v1/...`) | Auth / Guard | Task Backend |
| :--- | :--- | :--- | :--- |
| Config & Flags | `GET /config` | Public (`throttle:api`) | [`001` (`BE-0.1` / `BE-001`)](./001-be-feature-flags.md) *(Done)* |
| Auth Core | `POST /auth/login`, `POST /auth/register`, `POST /auth/logout`, `GET /auth/me`, `POST /auth/forgot-password`, `POST /auth/reset-password` | Public / `auth:sanctum` | [`005` (`BE-1.1`)](./005-be-auth-refactor-envelope-snake-case-identifier.md) *(Done)* |
| Auth OTP (`DG-3`) | `POST /auth/otp/send`, `POST /auth/otp/verify`, `POST /auth/password/reset-otp` | Public + strict throttle | [`006` (`BE-1.2`)](./006-be-auth-otp-email-first-whatsapp-plugin.md) |
| Branches (`DG-1`) | `GET /branches` | Public | [`007` (`BE-2.1`)](./007-be-branch-module-multi-branch.md) |
| Menu Client (`DG-5`) | `GET /menu`, `GET /menu/{id}` | Public | [`008` (`BE-2.2`)](./008-be-menu-domain-client-catalog.md) |
| Menu Admin (`DG-4`) | `GET /admin/menu`, `POST /admin/menu`, `PUT /admin/menu/{id}`, `PATCH /admin/menu/{id}/stock` | `auth:sanctum` + `staff.only` | [`009` (`BE-2.3`)](./009-be-admin-menu-stock-manager.md) |
| Vouchers Client | `GET /vouchers`, `POST /vouchers/validate` | Public / optional Sanctum | [`010` (`BE-2.4`)](./010-be-voucher-domain-client-validation.md) |
| Vouchers Admin (`DG-4`) | `GET /admin/vouchers`, `POST /admin/vouchers`, `PUT /admin/vouchers/{id}`, `PATCH /admin/vouchers/{id}/toggle` | `auth:sanctum` + `staff.only` | [`011` (`BE-2.5`)](./011-be-admin-voucher-manager.md) |
| Floor Plan | `GET /floor-plan/availability` | Public | [`012` (`BE-3.1`)](./012-be-floor-plan-schema-availability.md) |
| Floor Plan Hold (`DG-2`) | `POST /floor-plan/holds` + scheduler `booking:release-expired-holds` | Public / optional Sanctum | [`013` (`BE-3.2`)](./013-be-floor-plan-pessimistic-hold-scheduler.md) |
| Reservation Create | `POST /reservations` | Public (`online`) / `staff.only` (`walk_in`) | [`014` (`BE-4.1`)](./014-be-reservation-core-creation-walkin-authz.md) |
| Reservation Read & Lookup | `GET /reservations`, `POST /reservations/lookup`, `GET /reservations/{code}` | `auth:sanctum` / Public+throttle / `ReservationAccessAuthorizer` | [`015` (`BE-4.2`)](./015-be-reservation-history-guest-lookup-access-token.md) |
| Reservation Self-Service (`DG-2`) | `GET /reservations/{code}/cancel-preview`, `POST /reservations/{code}/cancel`, `PATCH /reservations/{code}/reschedule` | `ReservationAccessAuthorizer` (Owner / `X-Guest-Access-Token`) | [`016` (`BE-4.3`)](./016-be-reservation-cancel-refund-reschedule.md) |
| Admin Bookings & Check-in (`DG-4`) | `GET /admin/bookings`, `GET /admin/bookings/{code}`, `PATCH /admin/bookings/{code}/status`, `POST /admin/check-in` | `auth:sanctum` + `staff.only` | [`017` (`BE-4.4`)](./017-be-admin-bookings-status-qr-checkin.md) |
| Payments Charge & Status (`DG-2`) | `POST /payments`, `GET /payments/{id}/status` | `ReservationAccessAuthorizer` | [`018` (`BE-5.1`)](./018-be-payment-midtrans-charge-status.md) |
| Payments Midtrans Webhook (`DG-2`) | `POST /payments/midtrans/webhook` | **No `auth:sanctum`** + SHA-512 `signature_key` | [`019` (`BE-5.2`)](./019-be-payment-midtrans-webhook-idempotency.md) |
| Profile & Dietary | `GET /profile`, `PATCH /profile`, `GET /profile/dietary`, `PUT /profile/dietary` | `auth:sanctum` | [`020` (`BE-5.3`)](./020-be-profile-dietary-staff-profile.md) |
| Media S3 Presign | `POST /media/presign` | `auth:sanctum` (+ `staff.only` untuk `menu_dish`/`floor_plan`) | [`021` (`BE-5.4`)](./021-be-media-presigned-s3-upload.md) |
| Admin Analytics (`DG-4`) | `GET /admin/analytics/dashboard` | `auth:sanctum` + `staff.only` | [`022` (`BE-5.5`)](./022-be-admin-dashboard-analytics.md) |
