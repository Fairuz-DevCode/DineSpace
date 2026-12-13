# 004 — [BE-0.4] Ekstensi Skema `users`, Role RBAC (`customer`/`host`/`staff`/`admin`) & Middleware Isolasi Portal

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-0.4` (`004-be-rbac-roles-portal-isolation-middleware`) |
| **Domain** | `backend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Backend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/backend/004-be-rbac-roles-portal-isolation-middleware.md`](../../plan/backend/004-be-rbac-roles-portal-isolation-middleware.md) |
| **Branch** | `Fairuz-DevCode/feat-backend-plans-002` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/ningyo` |
| **Base Commit** | `d0e392f` |
| **Commit** | `8c1a909d614f9ee27c651dfe604b5f37cd155a17` (`8c1a909`) — `feat(rbac): extend users schema, seed DineBook roles, and add staff.only portal isolation middleware (BE-0.4)` |
| **Migrasi DB** | `backend/app/Modules/User/Database/Migrations/2026_12_23_000001_add_dinebook_profile_columns_to_users_table.php` |

---

## 1. Ringkasan Perubahan

Ekstensi tabel `users` untuk profil customer & staf DineBook, standarisasi 4 role RBAC + 7 permission domain, helper normalisasi WhatsApp, serta middleware isolasi Admin Portal:

1. Menambahkan migrasi `2026_12_23_000001_add_dinebook_profile_columns_to_users_table.php` di modul `User` (auto-loaded oleh `ModularServiceProvider`) dengan 9 kolom profil customer/staf serta rollback `down()` yang aman untuk SQLite maupun MariaDB.
2. Membuat backed enum `App\Modules\User\Domain\Enums\UserRole` (`customer`, `host`, `staff`, `admin`) dilengkapi helper `staffRoles()`, `values()`, dan `isStaffRole()`.
3. Membuat `App\Modules\Core\Support\PhoneNormalizer::normalize()` (strip spasi/strip/tanda kurung/titik, konversi `08xx` → `+628xx`, `628xx` → `+628xx`, `0062xx` → `+62xx`).
4. Memperbarui model `User`: menambahkan 9 kolom baru ke `$fillable`, `$casts` (`birthday => 'date'`, `dietary_tags => 'array'`), serta helper strict-Eloquent-safe `isStaff(): bool` dan `getPrimaryRole(): string` (`$this->relationLoaded('roles') ? $this->roles : $this->roles()->get()` — tidak pernah memicu `LazyLoadingViolationException`).
5. Memperbarui `UserFactory` dengan default profil aman terhadap `preventAccessingMissingAttributes()` serta state `customer()`, `host()`, `staff()`, dan `admin()`.
6. Membuat `DineBookRolesSeeder` idempotent (`firstOrCreate` + `syncPermissions`, guard `api`) untuk 4 role (`customer`, `host`, `staff`, `admin`) dan 7 permission domain (`analytics.view`, `bookings.view`, `bookings.update`, `bookings.walk_in`, `checkin.execute`, `menu.manage`, `vouchers.manage`), dipanggil dari `DatabaseSeeder` tanpa menghapus role boilerplate (`Super Admin`, `Editor`, `Viewer`).
7. Membuat middleware `EnsureStaffRole` dan mendaftarkan alias `'staff.only'` di `backend/bootstrap/app.php` yang menolak non-staff dengan `403 FORBIDDEN` + `"errors":{}`.
8. Menambahkan unit test `PhoneNormalizerTest` dan feature test `StaffPortalIsolationTest`.

- **Deviasi terhadap rencana**: Tidak ada (seluruh target file, kolom migrasi, role/permission, dan kriteria penerimaan terpenuhi).

---

## 2. Daftar File yang Ditambah / Diubah / Dihapus

### Ditambah (7 file)
- `backend/app/Modules/User/Database/Migrations/2026_12_23_000001_add_dinebook_profile_columns_to_users_table.php`
- `backend/app/Modules/User/Domain/Enums/UserRole.php`
- `backend/app/Modules/Core/Support/PhoneNormalizer.php`
- `backend/app/Modules/Core/Http/Middleware/EnsureStaffRole.php`
- `backend/database/seeders/DineBookRolesSeeder.php`
- `backend/tests/Feature/Core/StaffPortalIsolationTest.php`
- `backend/tests/Unit/Core/PhoneNormalizerTest.php`

### Diubah (4 file)
- `backend/app/Modules/User/Infrastructure/Models/User.php`
- `backend/app/Modules/User/Database/Factories/UserFactory.php`
- `backend/bootstrap/app.php`
- `backend/database/seeders/DatabaseSeeder.php`

### Dihapus
- Tidak ada.

---

## 3. Perubahan Migrasi DB, Kontrak Middleware & Environment

### 3.1 Migrasi Database (`users`)
- **File**: `backend/app/Modules/User/Database/Migrations/2026_12_23_000001_add_dinebook_profile_columns_to_users_table.php`
- **Kolom Ditambahkan**:
  - `whatsapp_number` (`string(20)`, nullable, unique)
  - `avatar_url` (`string(500)`, nullable)
  - `birthday` (`date`, nullable)
  - `membership_tier` (`string(50)`, nullable, default `'Silver Member'`)
  - `staff_code` (`string(32)`, nullable, unique)
  - `assigned_branch_id` (`string(32)`, nullable, indexed)
  - `current_shift` (`string(100)`, nullable)
  - `dietary_tags` (`json`, nullable)
  - `dietary_notes` (`string(250)`, nullable)
- **Rollback (`down()`)**: Men-drop unique/index (`whatsapp_number`, `staff_code`, `assigned_branch_id`) sebelum drop column agar aman di SQLite maupun MariaDB.

### 3.2 Kontrak Middleware Isolasi Portal (`staff.only`)
- **Alias**: `staff.only` (`App\Modules\Core\Http\Middleware\EnsureStaffRole`), dipasangkan bersama `auth:sanctum` pada rute `/api/v1/admin/*`:
  - Tanpa token → `401 UNAUTHORIZED` (`"errors":{}`)
  - Role `customer` / tanpa staff role → `403 FORBIDDEN` (`"errors":{}`)
  - Role `host`, `staff`, atau `admin` → lolos.

### 3.3 Variabel Environment
- Tidak ada penambahan/perubahan variabel `.env`.

---

## 4. Hasil Verifikasi & Gate Lulus

> **Catatan Lingkungan PHP**: Test berbasis database dijalankan di container resmi `php:8.4-cli-alpine` (`pdo_sqlite`), sedangkan unit test non-DB, Pint, dan PHPStan dijalankan di host PHP `8.5.4`.

| Gate / Pengujian | Lingkungan | Perintah | Hasil |
| :--- | :--- | :--- | :--- |
| **PHPUnit Targeted Task 004** | Docker `php:8.4-cli-alpine` (`pdo_sqlite`) | `vendor/bin/phpunit --filter="StaffPortalIsolationTest\|PhoneNormalizerTest\|DatabaseSeederTest\|UserModuleSmokeTest\|RolePermissionModuleTest"` | **PASS** — 24 tests, 92 assertions |
| **PHPUnit Full Suite** (Unit + Feature + Integration) | Docker `php:8.4-cli-alpine` (`pdo_sqlite`) | `docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd)/backend:/app" -w /app php:8.4-cli-alpine vendor/bin/phpunit` | **PASS** — 319 tests, 1,138 assertions, 0 failures, 4 pre-existing skipped |
| **PHPUnit Non-DB Unit Tests** | Host PHP `8.5.4` | `vendor/bin/phpunit` pada 9 file unit test Core & Auth non-DB | **PASS** — 43 tests, 156 assertions |
| **Static Analysis (PHPStan / Larastan Level 8)** | Host PHP `8.5.4` | `cd backend && vendor/bin/phpstan analyse` | **PASS** — `[OK] No errors` (161 files) |
| **Code Style (Laravel Pint)** | Host PHP `8.5.4` | `cd backend && vendor/bin/pint --test` | **PASS** — 265 files, 0 diff |

---

## 5. Catatan Handoff & Follow-Up Lintas Bot

1. **Decision Gates (`DG-3`, `DG-4`)**:
   - Kolom `whatsapp_number` & `PhoneNormalizer` mendukung penuh `DG-3` dan sudah dikonsumsi langsung oleh [`005` (`BE-1.1`)](./005-be-auth-refactor-envelope-snake-case-identifier.md).
   - Role `customer`/`host`/`staff`/`admin` dan middleware `staff.only` siap menjadi pondasi isolasi portal Admin (`DG-4`) pada seluruh rute `/api/v1/admin/*` (`BE-2.3`, `BE-2.5`, `BE-4.1`, `BE-4.4`, `BE-5.4`, `BE-5.5`).
2. **Keamanan Profil Customer (`BE-5.3`)**:
   - Pada implementasi [`../../plan/backend/020-be-profile-dietary-staff-profile.md`](../../plan/backend/020-be-profile-dietary-staff-profile.md), pastikan kolom sensitif staf (`staff_code`, `assigned_branch_id`, `current_shift`) tidak dapat dimodifikasi melalui endpoint `PATCH /api/v1/profile`.
3. **Pengujian QA (`Testing`)**:
   - Skenario isolasi portal (tolak `customer` dengan `403 FORBIDDEN`, terima `host`/`staff`/`admin`, tolak guest dengan `401 UNAUTHORIZED`) telah memiliki automated test `StaffPortalIsolationTest` dan siap diuji lanjut pada alur E2E `E2E-4`.
