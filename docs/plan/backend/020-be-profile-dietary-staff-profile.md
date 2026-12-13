# 020 — [BE-5.3] Modul `Profile` (Customer Profile, Dietary Preferences & Staff Profile Read-Only Shift)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-5.3` |
| **Fase** | Fase 5 — Modul Payment Midtrans, Profile, Media S3 & Analytics Admin |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`005-be-auth-refactor-envelope-snake-case-identifier.md`](./005-be-auth-refactor-envelope-snake-case-identifier.md) (`BE-1.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-3` [Locked]** (`whatsapp_number`), **`DG-4` [Locked]** (Staff Profile `A16` dengan `current_shift` read-only; Shift CRUD di Post-v1), `Frontend` (`FE-5.5` `M18–M18d`, `FE-6.1` `A16`) |
| **Referensi** | `backend/app/Modules/User/`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#h-profileschemats--analyticsschemats-locked--partial-profile--named-analytics-schemas) |
| **Pasangan Result** | `docs/result/backend/020-be-profile-dietary-staff-profile.md` |

---

## Tujuan & Konteks Singkat

Membangun modul domain **`Profile`** untuk manajemen profil pribadi Customer (`M18–M18b`), preferensi diet (`M18d`), serta tampilan profil Staff (`A16`) dengan informasi `staff_code`, `assigned_branch_id`, dan `current_shift` yang bersifat **read-only** sesuai keputusan terkunci **`DG-4`**.

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/Profile/` + registrasi `ProfileModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
- PHP 8.3 Backed Enum `DietaryTag`: `halal`, `no_peanuts`, `vegetarian`, `gluten_free`, `dairy_free`, `no_seafood` (selaras 1:1 dengan `DietaryPreferencesSchema`).
- 4 Endpoint terproteksi `auth:sanctum`:
  - `GET /api/v1/profile`: mengembalikan profil lengkap user aktif (`id`, `name`, `email`, `whatsapp_number`, `avatar_url`, `birthday`, `role`, `membership_tier`, `staff_code`, `assigned_branch_id`, `current_shift`, `email_verified_at`, `dietary: { tags, additional_notes }`).
  - `PATCH /api/v1/profile`: menerima `UpdateCustomerProfileRequest` (`name` 2..100, `email` unique ignore self, `whatsapp_number` dinormalisasi + unique ignore self, `birthday` `YYYY-MM-DD` nullable, `avatar_url` URL nullable) — **secara eksplisit menolak/mengabaikan mutasi mass-assignment** terhadap `role`, `staff_code`, `assigned_branch_id`, `current_shift`, `membership_tier`.
  - `GET /api/v1/profile/dietary`: mengembalikan `{ tags: string[], additional_notes: string|null }`.
  - `PUT /api/v1/profile/dietary`: menerima `UpdateDietaryPreferencesRequest` (`tags[]` validasi enum `DietaryTag`, deduplicated; `additional_notes` max 250 char nullable).
- Feature tests untuk Customer & Staff profile, unique email/WA ignore-self, dietary tags validasi enum, dan verifikasi bahwa `current_shift`/`staff_code`/`role` tidak dapat diubah lewat `PATCH /api/v1/profile`.

### Out of Scope / Non-Scope
- Presigned URL upload avatar (`POST /api/v1/media/presign` — dikerjakan pada [`BE-5.4`](./021-be-media-presigned-s3-upload.md)).
- Admin Shift CRUD (Post-v1 di balik `featureEnabled('shift_crud')` per `DG-4`).

## Target File

- **Create**:
  - `backend/app/Modules/Profile/Domain/Enums/DietaryTag.php`
  - `backend/app/Modules/Profile/Application/Actions/GetProfileAction.php`
  - `backend/app/Modules/Profile/Application/Actions/UpdateProfileAction.php`
  - `backend/app/Modules/Profile/Application/Actions/UpdateDietaryPreferencesAction.php`
  - `backend/app/Modules/Profile/Infrastructure/Http/Controllers/ProfileController.php`
  - `backend/app/Modules/Profile/Infrastructure/Http/Requests/UpdateProfileRequest.php`
  - `backend/app/Modules/Profile/Infrastructure/Http/Requests/UpdateDietaryPreferencesRequest.php`
  - `backend/app/Modules/Profile/Infrastructure/Http/Resources/ProfileResource.php`
  - `backend/app/Modules/Profile/Infrastructure/Providers/ProfileModuleServiceProvider.php`
  - `backend/app/Modules/Profile/Infrastructure/Routes/profile.php`
  - `backend/tests/Feature/Profile/ProfileAndDietaryTest.php`
- **Modify**:
  - `backend/bootstrap/app.php`
  - `backend/config/modules.php`

## Kontrak Data, API & Keamanan

- **Endpoint API (`auth:sanctum`)**:
  - `GET /api/v1/profile` (`throttle:120,1`)
  - `PATCH /api/v1/profile` (`throttle:30,1`)
  - `GET /api/v1/profile/dietary` (`throttle:120,1`)
  - `PUT /api/v1/profile/dietary` (`throttle:30,1`)
- **Keamanan**:
  - Hanya field whitelist dari `$request->validated()` (`name`, `email`, `whatsapp_number`, `birthday`, `avatar_url`) yang di-persist pada `PATCH /api/v1/profile` (mencegah privilege escalation ke `role` atau manipulasi `current_shift`/`staff_code`).
  - Jika `email` diubah, reset `email_verified_at = null`.

## Spesifikasi Teknis Detail

1. Normalisasi `whatsapp_number` melalui `PhoneNormalizer::normalize()` pada `UpdateProfileRequest::prepareForValidation()` sebelum cek `Rule::unique('users', 'whatsapp_number')->ignore($request->user()->id)`.
2. Pastikan `ProfileResource` eager-load `roles` dan memformat `birthday` sebagai `YYYY-MM-DD` (atau `null`).
3. Tulis feature test mencakup update profile sukses, duplicate WA/email user lain ditolak `422`, tamper `current_shift`/`staff_code`/`role` diabaikan, dan CRUD dietary preferences dengan validasi enum tag invalid `422`.

## Acceptance Criteria

- [ ] `GET/PATCH /api/v1/profile` & `GET/PUT /api/v1/profile/dietary` mematuhi `AuthUserSchema`, `UpdateCustomerProfileRequestSchema`, dan `DietaryPreferencesSchema`.
- [ ] `current_shift`, `staff_code`, dan `assigned_branch_id` tampil baca-saja untuk staf dan tidak dapat dimodifikasi via payload `PATCH /api/v1/profile`.
- [ ] Unauthenticated request ditolak `401 UNAUTHORIZED` (`"errors":{}`).

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="ProfileAndDietaryTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test profil & dietary hijau, PHPStan Level 8 0 error, Pint 0 diff.
