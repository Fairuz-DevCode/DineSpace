# 005 — [BE-1.1] Refactor `AuthController` ke `ApiResponse`, Perbaikan `UserResponseDTO` `snake_case` & Login `identifier`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-1.1` (`005-be-auth-refactor-envelope-snake-case-identifier`) |
| **Domain** | `backend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Backend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/backend/005-be-auth-refactor-envelope-snake-case-identifier.md`](../../plan/backend/005-be-auth-refactor-envelope-snake-case-identifier.md) |
| **Branch** | `Fairuz-DevCode/feat-backend-plans-002` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/ningyo` |
| **Base Commit** | `d0e392f` |
| **Commit** | `276af594889f5d0090b705e3779a54566321f715` (`276af59`) — `feat(auth): standardize ApiResponse envelope, snake_case UserResponseDTO, and identifier login (BE-1.1)` |
| **Migrasi DB** | Tidak ada *(menggunakan kolom dari [`004`](./004-be-rbac-roles-portal-isolation-middleware.md))* |

---

## 1. Ringkasan Perubahan

Penyelarasan seluruh endpoint Auth eksisting `/api/v1/auth/*` dengan kontrak final `ApiResponse`, `AuthSessionResponse`, dan `AuthUser` berformat `snake_case` penuh:

1. Refactor seluruh method `AuthController` (`login`, `register`, `logout`, `me`, `sendResetLink`, `resetPassword`) untuk menggunakan `ApiResponse::success()` / `ApiResponse::created()`.
2. Refactor `UserResponseDTO` agar mengimplementasikan `\JsonSerializable` (`jsonSerialize()` → `toArray()`) dengan 13 field penuh berformat `snake_case` (bebas bug serialisasi camelCase `emailVerifiedAt`/`createdAt`).
3. Memperluas `AuthRepositoryInterface` & `AuthRepository` dengan `findByWhatsappNumber()` dan `findByIdentifier()` (mendukung email & nomor WhatsApp ternormalisasi + eager-loading `roles`).
4. Memperbarui `LoginRequest`, `LoginRequestDTO`, & `LoginAction`: menerima `{ identifier, password }` atau `{ email, password }` (backward-compatible untuk Staff Login `A0` dan test eksisting), memverifikasi password via `Hash::check()` dengan pesan error generik `__('auth.failed')` (anti account enumeration), serta mengembalikan payload lengkap `{ token, type: "Bearer", expires_in, user }`.
5. Memperbarui `RegisterRequest`, `RegisterUserDTO`, & `RegisterUserAction`: menormalisasi `whatsapp_number` pada `prepareForValidation()`, validasi unique & regex `^\+?[0-9]{9,15}$`, `password_confirmation` opsional (divalidasi `confirmed` hanya bila dikirim), otomatis assign role `customer` (`guard_name = 'api'`), dan refresh + eager-load `roles` agar aman terhadap strict Eloquent guards.
6. Memperbarui `GetCurrentUserAction` untuk eager-load `roles` sebelum membangun `UserResponseDTO`.
7. Menambahkan feature test `CustomerIdentifierAuthTest` serta memperbarui unit & smoke test modul `Auth`.

- **Migrasi DB**: Tidak ada.
- **Deviasi / Penyesuaian terhadap rencana**:
  - Turut memperbarui `GetCurrentUserAction.php` dan `GetCurrentUserActionTest.php` agar `roles` selalu di-eager-load sebelum membangun `UserResponseDTO` sehingga bebas `LazyLoadingViolationException`.

---

## 2. Daftar File yang Ditambah / Diubah / Dihapus

### Ditambah (1 file)
- `backend/tests/Feature/Auth/CustomerIdentifierAuthTest.php`

### Diubah (16 file)
- `backend/app/Modules/Auth/Infrastructure/Http/Controllers/AuthController.php`
- `backend/app/Modules/Auth/Application/DTO/UserResponseDTO.php`
- `backend/app/Modules/Auth/Application/DTO/LoginRequestDTO.php`
- `backend/app/Modules/Auth/Application/DTO/RegisterUserDTO.php`
- `backend/app/Modules/Auth/Application/Actions/LoginAction.php`
- `backend/app/Modules/Auth/Application/Actions/RegisterUserAction.php`
- `backend/app/Modules/Auth/Application/Actions/GetCurrentUserAction.php`
- `backend/app/Modules/Auth/Infrastructure/Http/Requests/LoginRequest.php`
- `backend/app/Modules/Auth/Infrastructure/Http/Requests/RegisterRequest.php`
- `backend/app/Modules/Auth/Infrastructure/Repositories/AuthRepositoryInterface.php`
- `backend/app/Modules/Auth/Infrastructure/Repositories/AuthRepository.php`
- `backend/tests/Feature/AuthModuleSmokeTest.php`
- `backend/tests/Unit/Auth/UserResponseDTOTest.php`
- `backend/tests/Unit/Auth/LoginActionTest.php`
- `backend/tests/Unit/Auth/RegisterUserActionTest.php`
- `backend/tests/Unit/Auth/GetCurrentUserActionTest.php`

### Dihapus
- Tidak ada.

---

## 3. Perubahan Kontrak API, DTO, Migrasi & Environment

### 3.1 Kontrak Endpoint Auth (`/api/v1/auth/*`)

| Method | Path | Middleware | Request Payload | Success Status & Response (`ApiResponse`) | Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | `throttle:3,60` | `{ name, email, whatsapp_number?, password, password_confirmation? }` | `201`: `{ status: "success", message: "User registered successfully", data: AuthSessionResponse }` | `422 VALIDATION_ERROR`, `429 TOO_MANY_REQUESTS` |
| `POST` | `/api/v1/auth/login` | `throttle:5,15` | `{ identifier, password }` **atau** `{ email, password }` | `200`: `{ status: "success", message: "Authenticated successfully", data: AuthSessionResponse }` | `422 VALIDATION_ERROR`, `429 TOO_MANY_REQUESTS` |
| `GET` | `/api/v1/auth/me` | `auth:sanctum`, `throttle:120,1` | — | `200`: `{ status: "success", message: "Authenticated user retrieved", data: AuthUser }` | `401 UNAUTHORIZED` |
| `POST` | `/api/v1/auth/logout` | `auth:sanctum`, `throttle:60,1` | — | `200`: `{ status: "success", message: "Logged out successfully", data: null }` | `401 UNAUTHORIZED` |
| `POST` | `/api/v1/auth/forgot-password` | `throttle:3,60` | `{ email }` | `200`: `{ status: "success", message: "<status>", data: null }` | `422 VALIDATION_ERROR`, `429 TOO_MANY_REQUESTS` |
| `POST` | `/api/v1/auth/reset-password` | `throttle:3,60` | `{ email, token, password, password_confirmation }` | `200`: `{ status: "success", message: "<status>", data: null }` | `422 VALIDATION_ERROR`, `429 TOO_MANY_REQUESTS` |

### 3.2 Bentuk `AuthSessionResponse` (`data`) & `AuthUser` (`snake_case` — 13 Field)
```json
{
  "token": "1|plainTextToken...",
  "type": "Bearer",
  "expires_in": null,
  "user": {
    "id": 1,
    "name": "Budi Santoso",
    "email": "budi@example.com",
    "whatsapp_number": "+6281234567890",
    "avatar_url": null,
    "role": "customer",
    "staff_code": null,
    "assigned_branch_id": null,
    "current_shift": null,
    "membership_tier": "Silver Member",
    "email_verified_at": null,
    "created_at": "2026-12-23T06:09:00.000000Z",
    "updated_at": "2026-12-23T06:09:00.000000Z"
  }
}
```

### 3.3 Migrasi DB & Variabel Environment
- **Migrasi DB**: Tidak ada tambahan baru (memanfaatkan migrasi `users` dari [`004`](./004-be-rbac-roles-portal-isolation-middleware.md)).
- **Variabel Environment**: Tidak ada penambahan/perubahan variabel `.env`.

---

## 4. Hasil Verifikasi & Gate Lulus

> **Catatan Lingkungan PHP**: Test berbasis database dijalankan di container resmi `php:8.4-cli-alpine` (`pdo_sqlite`), sedangkan unit test non-DB, Pint, dan PHPStan dijalankan di host PHP `8.5.4`.

| Gate / Pengujian | Lingkungan | Perintah | Hasil |
| :--- | :--- | :--- | :--- |
| **PHPUnit Targeted Task 005** | Docker `php:8.4-cli-alpine` (`pdo_sqlite`) | `vendor/bin/phpunit --filter="Auth\|UserResponseDTO\|Login\|Register\|Logout\|GetCurrentUser\|ResetPassword\|SendPasswordResetLink\|SessionToken\|IssueToken\|TwoFactor"` | **PASS** — 79 tests, 359 assertions (1 pre-existing skip) |
| **PHPUnit Full Suite** (Unit + Feature + Integration) | Docker `php:8.4-cli-alpine` (`pdo_sqlite`) | `docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd)/backend:/app" -w /app php:8.4-cli-alpine vendor/bin/phpunit` | **PASS** — 319 tests, 1,138 assertions, 0 failures, 4 pre-existing skipped |
| **PHPUnit Non-DB Unit Tests** | Host PHP `8.5.4` | `vendor/bin/phpunit` pada 9 file unit test Core & Auth non-DB | **PASS** — 43 tests, 156 assertions |
| **Static Analysis (PHPStan / Larastan Level 8)** | Host PHP `8.5.4` | `cd backend && vendor/bin/phpstan analyse` | **PASS** — `[OK] No errors` (161 files) |
| **Code Style (Laravel Pint)** | Host PHP `8.5.4` | `cd backend && vendor/bin/pint --test` | **PASS** — 265 files, 0 diff |

---

## 5. Catatan Handoff & Follow-Up Lintas Bot

1. **Keselarasan Kontrak `Frontend` (`FE-1.1`, `FE-5.3`, `FE-6.1`)**:
   - Seluruh endpoint `/api/v1/auth/*` sudah selaras dengan `AuthSessionResponseSchema` dan `AuthUserSchema` pada [`../frontend/005-fe-dto-common-auth.md`](../frontend/005-fe-dto-common-auth.md) (`snake_case` penuh, `logout` mengembalikan `data: null`, `register` menerima `password_confirmation` opsional, `login` mendukung `identifier` email/WA maupun `email` untuk Staff Login `A0`).
2. **Task Backend Berikutnya (Terbuka)**:
   - [`../../plan/backend/006-be-auth-otp-email-first-whatsapp-plugin.md`](../../plan/backend/006-be-auth-otp-email-first-whatsapp-plugin.md) (`BE-1.2` — Auth OTP 6-digit Email-First & plug-in WhatsApp sesuai `DG-3`).
   - [`../../plan/backend/020-be-profile-dietary-staff-profile.md`](../../plan/backend/020-be-profile-dietary-staff-profile.md) (`BE-5.3` — Customer Profile, Dietary & Staff Profile Read-Only Shift).
3. **Verifikasi QA (`Testing`)**:
   - Siap diuji pada alur login Email/WhatsApp (`M7`), registrasi customer (`M7b`), dan Staff Login (`A0`) serta verifikasi anti account enumeration pada branch `Fairuz-DevCode/feat-backend-plans-002`.
