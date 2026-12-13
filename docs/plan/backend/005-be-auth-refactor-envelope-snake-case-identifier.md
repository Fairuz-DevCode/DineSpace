# 005 — [BE-1.1] Refactor `AuthController` ke `ApiResponse`, Perbaikan `UserResponseDTO` `snake_case` & Login `identifier`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-1.1` |
| **Fase** | Fase 1 — Refactor Auth Eksisting & Auth OTP 6-Digit Email-First |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`002-be-api-response-exceptions-hardening.md`](./002-be-api-response-exceptions-hardening.md) (`BE-0.2`), [`004-be-rbac-roles-portal-isolation-middleware.md`](./004-be-rbac-roles-portal-isolation-middleware.md) (`BE-0.4`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-3` [Locked]** (`identifier` email/WA & `whatsapp_number`), `Frontend` (`FE-1.1` `auth.schema.ts`, `FE-5.3` `M7/M7b`, `FE-6.1` `A0`) |
| **Referensi** | `backend/app/Modules/Auth/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#b-authschemats-locked--dg-3-opsi-a) |
| **Pasangan Result** | `docs/result/backend/005-be-auth-refactor-envelope-snake-case-identifier.md` |

---

## Tujuan & Konteks Singkat

Menyelaraskan seluruh endpoint Auth eksisting (`/api/v1/auth/login`, `register`, `logout`, `me`, `forgot-password`, `reset-password`) dengan kontrak final `AuthSessionResponseSchema` dan `AuthUserSchema`: mengganti `response()->json()` manual di `AuthController` ke `ApiResponse::success()`/`ApiResponse::created()`, memperbaiki bug serialisasi camelCase pada `UserResponseDTO`, serta menambahkan dukungan login menggunakan `identifier` (Email atau nomor WhatsApp) dan registrasi dengan `whatsapp_number`.

## Scope & Non-Scope

### In Scope
- Refactor `AuthController` agar seluruh method menggunakan `ApiResponse::success()` / `ApiResponse::created()` (menyertakan `status`, `message`, `data` konsisten).
- Refactor `UserResponseDTO`:
  - Implementasi `JsonSerializable` (`jsonSerialize()` mengembalikan `toArray()`) agar tidak pernah terserialisasi camelCase (`emailVerifiedAt` → `email_verified_at`).
  - Sertakan seluruh field `AuthUserSchema`: `id`, `name`, `email`, `whatsapp_number`, `avatar_url`, `role`, `staff_code`, `assigned_branch_id`, `current_shift`, `membership_tier`, `email_verified_at`, `created_at`, `updated_at`.
- Refactor `LoginAction` & `RegisterUserAction` agar mengembalikan struktur lengkap `AuthSessionResponseSchema`: `token`, `type` (`'Bearer'`), `expires_in`, dan `user` (`UserResponseDTO::fromUser($user)->toArray()`).
- Adaptasi `LoginRequest`, `LoginRequestDTO`, `AuthRepository`, dan `LoginAction`:
  - Menerima `identifier` (email ATAU nomor WhatsApp) **atau** `email` (backward-compatible untuk Staff Login `A0` dan test boilerplate eksisting).
  - Normalisasi nomor WhatsApp via `PhoneNormalizer` saat `identifier` bukan email, lalu verifikasi password dengan `Hash::check()` (hindari enumeration email vs WA yang berbeda pesan error).
- Adaptasi `RegisterRequest`, `RegisterUserDTO`, dan `RegisterUserAction`:
  - Menerima `whatsapp_number` (opsional pada test lama atau tervalidasi format `^\+?[0-9]{9,15}$` & unique pada tabel `users` setelah dinormalisasi).
  - Menerima `password` min 8 karakter; jika `password_confirmation` dikirim, validasi `confirmed` (memungkinkan payload `CustomerRegisterRequestSchema` dari `M7b` yang tanpa `password_confirmation` sekaligus menjaga kompatibilitas test eksisting).
  - Otomatis assign role `customer` pada user baru (`Role::firstOrCreate(['name' => 'customer', 'guard_name' => 'api'])`).
- Pembaruan unit & feature test Auth eksisting + tambahan test login WA & assertion key `snake_case`.

### Out of Scope / Non-Scope
- Endpoint OTP 6-digit (`POST /api/v1/auth/otp/*`, `reset-otp`) — dikerjakan pada [`BE-1.2`](./006-be-auth-otp-email-first-whatsapp-plugin.md).
- Endpoint edit profil (`PATCH /api/v1/profile`) — dikerjakan pada [`BE-5.3`](./020-be-profile-dietary-staff-profile.md).

## Target File

- **Modify**:
  - `backend/app/Modules/Auth/Infrastructure/Http/Controllers/AuthController.php`
  - `backend/app/Modules/Auth/Application/DTO/UserResponseDTO.php`
  - `backend/app/Modules/Auth/Application/DTO/LoginRequestDTO.php`
  - `backend/app/Modules/Auth/Application/DTO/RegisterUserDTO.php`
  - `backend/app/Modules/Auth/Application/Actions/LoginAction.php`
  - `backend/app/Modules/Auth/Application/Actions/RegisterUserAction.php`
  - `backend/app/Modules/Auth/Infrastructure/Http/Requests/LoginRequest.php`
  - `backend/app/Modules/Auth/Infrastructure/Http/Requests/RegisterRequest.php`
  - `backend/app/Modules/Auth/Infrastructure/Repositories/AuthRepositoryInterface.php`
  - `backend/app/Modules/Auth/Infrastructure/Repositories/AuthRepository.php`
  - `backend/tests/Feature/AuthModuleSmokeTest.php`
  - `backend/tests/Unit/Auth/UserResponseDTOTest.php`
  - `backend/tests/Unit/Auth/LoginActionTest.php`
  - `backend/tests/Unit/Auth/RegisterUserActionTest.php`
- **Create**:
  - `backend/tests/Feature/Auth/CustomerIdentifierAuthTest.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `POST /api/v1/auth/login` (`throttle:5,15`): menerima `{ identifier, password }` ATAU `{ email, password }`.
  - `POST /api/v1/auth/register` (`throttle:3,60`): menerima `{ name, email, whatsapp_number?, password, password_confirmation? }`.
  - `POST /api/v1/auth/logout` (`auth:sanctum`): mengembalikan `ApiResponse::success(null, 'Logged out successfully')`.
  - `GET /api/v1/auth/me` (`auth:sanctum`): mengembalikan `ApiResponse::success($user->toArray(), 'Authenticated user retrieved')`.
- **Response `AuthSessionResponse` (`data`)**:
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
      "email_verified_at": null
    }
  }
  ```
- **Keamanan**:
  - Error login gagal mengembalikan pesan generik (`__('auth.failed')`) agar tidak membocorkan apakah email atau nomor WhatsApp terdaftar.
  - Eager-load `roles` sebelum membangun `UserResponseDTO::fromUser($user)`.

## Spesifikasi Teknis Detail

1. Tambahkan `findByWhatsappNumber(string $normalizedNumber): ?User` dan `findByIdentifier(string $identifier): ?User` pada `AuthRepositoryInterface` & `AuthRepository`.
2. Perbarui `LoginRequest` rules: `'identifier' => ['required_without:email', 'string', 'min:3']`, `'email' => ['required_without:identifier', 'string', 'email']`, `'password' => ['required', 'string']`.
3. Perbarui `RegisterRequest` agar menormalisasi `whatsapp_number` pada `prepareForValidation()`, memvalidasi `unique:users,whatsapp_number`, dan hanya memberlakukan aturan `confirmed` bila `password_confirmation` hadir di input.
4. Perbarui `UserResponseDTO` mengimplementasikan `\JsonSerializable` dan memuat seluruh field kontrak `AuthUserSchema` dalam `snake_case`.
5. Refactor seluruh method di `AuthController` memakai `ApiResponse::success()` / `ApiResponse::created()`.
6. Perbarui unit test `UserResponseDTOTest` dan `AuthModuleSmokeTest` untuk memverifikasi `status`, `message`, `data.type === 'Bearer'`, dan tidak adanya key camelCase (`emailVerifiedAt`, `createdAt`).

## Acceptance Criteria

- [ ] `POST /api/v1/auth/login` berhasil menggunakan `email`, `identifier` (email), maupun `identifier` (nomor WA `08xx` / `+628xx`).
- [ ] `POST /api/v1/auth/register` menyimpan `whatsapp_number` ternormalisasi dan otomatis memberikan role `customer`.
- [ ] Seluruh response Auth memakai envelope `ApiResponse` (`status`, `message`, `data`) dan seluruh field `user` berformat `snake_case` tanpa satu pun key camelCase.
- [ ] Seluruh unit & feature test Auth eksisting + baru lulus 100%.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="Auth" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test modul `Auth` (unit + feature + 2FA) hijau, PHPStan Level 8 0 error, Pint 0 diff.
