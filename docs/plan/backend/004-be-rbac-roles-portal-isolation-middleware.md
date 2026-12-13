# 004 — [BE-0.4] Ekstensi Skema `users`, Role RBAC (`customer`/`host`/`staff`/`admin`) & Middleware Isolasi Portal

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-0.4` |
| **Fase** | Fase 0 — Fondasi Core, Feature Flags, Kontrak Error & Generator DTO |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`002-be-api-response-exceptions-hardening.md`](./002-be-api-response-exceptions-hardening.md) (`BE-0.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-3` [Locked]** (kolom `whatsapp_number` & role `customer`/`host`/`staff`/`admin`), **`DG-4` [Locked]** (isolasi portal admin `A0–A18` & staff metadata) |
| **Referensi** | `backend/app/Modules/User/Infrastructure/Models/User.php`, `backend/app/Modules/User/Infrastructure/Traits/HasRoles.php`, `backend/database/seeders/DatabaseSeeder.php`, [`docs/PRD.md`](../../PRD.md#2-user-roles-and-portal-isolation) |
| **Pasangan Result** | `docs/result/backend/004-be-rbac-roles-portal-isolation-middleware.md` |

---

## Tujuan & Konteks Singkat

Memperluas tabel `users` eksisting dengan atribut profil customer & staf yang dibutuhkan `.figcraft` (`whatsapp_number`, `avatar_url`, `birthday`, `membership_tier`, `staff_code`, `assigned_branch_id`, `current_shift`, `dietary_tags`, `dietary_notes`), membakukan 4 role resmi DineBook (`customer`, `host`, `staff`, `admin`) di atas modul `Role`/`Permission` eksisting, serta membangun middleware isolasi portal **`EnsureStaffRole`** agar akun `customer` selalu ditolak dengan `403 FORBIDDEN` saat mencoba mengakses endpoint `/api/v1/admin/*`.

## Scope & Non-Scope

### In Scope
- Migration penambahan kolom pada `users` (di `backend/app/Modules/User/Database/Migrations/`):
  - `whatsapp_number` (`string(20)`, nullable, unique)
  - `avatar_url` (`string(500)`, nullable)
  - `birthday` (`date`, nullable)
  - `membership_tier` (`string(50)`, nullable, default `'Silver Member'`)
  - `staff_code` (`string(32)`, nullable, unique)
  - `assigned_branch_id` (`string(32)`, nullable, indexed)
  - `current_shift` (`string(100)`, nullable)
  - `dietary_tags` (`json`, nullable)
  - `dietary_notes` (`string(250)`, nullable)
- Enum PHP 8.3 `App\Modules\User\Domain\Enums\UserRole` (`customer`, `host`, `staff`, `admin`) beserta helper `isStaffRole()`.
- Pembaruan model `User`: tambahkan kolom baru ke `$fillable`, `$casts` (`birthday => 'date'`, `dietary_tags => 'array'`), helper method `getPrimaryRole(): string` dan `isStaff(): bool` (memeriksa role `admin`, `staff`, atau `host` tanpa memicu lazy loading exception).
- Seeder `DineBookRolesSeeder` untuk membuat role `customer`, `host`, `staff`, `admin` (`guard_name = 'api'`) dan permission domain (`analytics.view`, `bookings.view`, `bookings.update`, `bookings.walk_in`, `checkin.execute`, `menu.manage`, `vouchers.manage`), dipanggil dari `DatabaseSeeder` tanpa menghapus role boilerplate yang dipakai test eksisting (`DatabaseSeederTest`).
- Middleware `EnsureStaffRole` (didaftarkan dengan alias `staff.only` di `bootstrap/app.php`) yang memeriksa `$request->user()?->isStaff()` dan mengembalikan `403 FORBIDDEN` (`ApiResponse::error`) bila bukan staff.
- Helper normalisasi nomor WhatsApp (`PhoneNormalizer::normalize()` — mengubah `08xx` / `628xx` / `+62 8xx` menjadi format kanonis `+628xx`).

### Out of Scope / Non-Scope
- Refactor `AuthController` dan `UserResponseDTO` (dikerjakan pada [`BE-1.1`](./005-be-auth-refactor-envelope-snake-case-identifier.md)).
- Endpoint CRUD profile & dietary (dikerjakan pada [`BE-5.3`](./020-be-profile-dietary-staff-profile.md)).

## Target File

- **Create**:
  - `backend/app/Modules/User/Database/Migrations/2026_12_23_000001_add_dinebook_profile_columns_to_users_table.php`
  - `backend/app/Modules/User/Domain/Enums/UserRole.php`
  - `backend/app/Modules/Core/Support/PhoneNormalizer.php`
  - `backend/app/Modules/Core/Http/Middleware/EnsureStaffRole.php`
  - `backend/database/seeders/DineBookRolesSeeder.php`
  - `backend/tests/Feature/Core/StaffPortalIsolationTest.php`
  - `backend/tests/Unit/Core/PhoneNormalizerTest.php`
- **Modify**:
  - `backend/app/Modules/User/Infrastructure/Models/User.php`
  - `backend/app/Modules/User/Database/Factories/UserFactory.php` *(tambah state `customer()`, `staff()`, `host()`, `admin()`)*
  - `backend/bootstrap/app.php` *(alias middleware `staff.only`)*
  - `backend/database/seeders/DatabaseSeeder.php`

## Kontrak Data, API & Keamanan

- **Role Hierarchy**:
  - `customer`: Akses Client Portal saja (ditolak `403` pada seluruh `/api/v1/admin/*` dan `source=walk_in`).
  - `host`, `staff`, `admin`: Diizinkan mengakses `/api/v1/admin/*` sesuai granularitas permission; `admin` memiliki seluruh permission domain.
- **Keamanan & Strict Eloquent**:
  - Karena `Model::preventLazyLoading()` aktif di non-production, `User::isStaff()` dan `User::getPrimaryRole()` harus menggunakan `$this->relationLoaded('roles') ? $this->roles : $this->roles()->get()` atau query eksplisit agar tidak pernah melempar `LazyLoadingViolationException`.
  - Kolom sensitif (`staff_code`, `assigned_branch_id`, `current_shift`) tidak boleh dapat dimodifikasi oleh endpoint customer profile (`BE-5.3`).

## Spesifikasi Teknis Detail

1. Buat migration tambahan kolom pada `users` dengan `down()` rollback yang bersih (drop index sebelum drop column agar aman di SQLite & MariaDB).
2. Buat `UserRole` backed enum (`customer`, `host`, `staff`, `admin`) dengan static method `staffRoles(): array`.
3. Buat `PhoneNormalizer::normalize(string $raw): string` (strip spasi/strip/tanda kurung, konversi awalan `0` → `+62`, pastikan awalan `+`).
4. Perbarui `User` model (`$fillable`, `$casts`, `isStaff()`, `getPrimaryRole()`) dan `UserFactory` states.
5. Buat `DineBookRolesSeeder` idempotent (`firstOrCreate`) dan panggil dari `DatabaseSeeder`.
6. Buat `EnsureStaffRole` middleware dan daftarkan alias `'staff.only' => EnsureStaffRole::class` di `bootstrap/app.php`.

## Acceptance Criteria

- [ ] Migration berjalan mulus (`migrate:fresh --seed`) di MariaDB maupun SQLite in-memory testing.
- [ ] User dengan role `customer` menerima `403 FORBIDDEN` (dengan `"errors":{}`) saat mengakses route ber-middleware `staff.only`.
- [ ] User dengan role `admin`, `staff`, atau `host` lolos middleware `staff.only`.
- [ ] Seluruh test eksisting (`DatabaseSeederTest`, `UserModuleSmokeTest`, `RolePermissionModuleTest`) tetap lulus 100%.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="StaffPortalIsolationTest|PhoneNormalizerTest|DatabaseSeederTest|UserModuleSmokeTest|RolePermissionModuleTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test isolasi & RBAC hijau, PHPStan Level 8 0 error, Pint 0 diff.
