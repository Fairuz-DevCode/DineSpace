# 003 — [BE-0.3] Upgrade Penuh `scripts/generate-php-dto.mjs` (`$ref`, `nullable`, Sorting, Larastan PHPDoc & Stale Cleanup)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-0.3` (`003-be-upgrade-php-dto-generator`) |
| **Domain** | `backend` |
| **Status** | **Done** |
| **Tanggal Selesai** | 2026-12-23 |
| **Pelaksana** | Bot `Backend` *(dicatat oleh Bot `Docs`)* |
| **Pasangan Plan** | [`../../plan/backend/003-be-upgrade-php-dto-generator.md`](../../plan/backend/003-be-upgrade-php-dto-generator.md) |
| **Branch** | `Fairuz-DevCode/feat-backend-plans-002` |
| **Worktree** | `/home/allrole/orca/workspaces/Dine Space/ningyo` |
| **Base Commit** | `d0e392f` |
| **Commit** | `753ba20e0512ea2cff0fd9489212e3bb5d2e4b68` (`753ba20`) — `feat(dto): upgrade PHP DTO generator with ref, nullable, sorting, Larastan PHPDoc, and stale cleanup (BE-0.3)` |
| **Migrasi DB** | Tidak ada |

---

## 1. Ringkasan Perubahan

Upgrade menyeluruh `scripts/generate-php-dto.mjs` sesuai keputusan terkunci **`DG-6` (Opsi A)** tanpa menambahkan dependency npm baru:

1. **Klasifikasi Schema & `allOf` Composition**: Hanya men-generate `*Dto.php` untuk schema bertipe `object` (skip standalone string enum/scalar aliases) dan mendukung penggabungan `allOf`.
2. **Resolusi `$ref`**: `$ref` ke object schema dipetakan ke `FooDto`; `$ref` ke enum/primitive dipetakan ke scalar (`string`, `int`, dll.); array dengan `items.$ref` dipetakan ke `array` + PHPDoc `array<int, FooDto>` dan konversi `array_map` + `use function array_map;` pada `toArray()`.
3. **Dukungan `nullable`**: Mendukung OpenAPI 3.0.3 `nullable: true`, `allOf: [{ $ref }] + nullable: true`, `anyOf`/`oneOf` dengan `{ type: 'null' }`, serta array `type: ['string', 'null']` (aman terhadap PHP 8.3+ `mixed` tanpa `?mixed`).
4. **Sorting Parameter Constructor**: Otomatis menempatkan seluruh properti `required` (termasuk required-nullable `?T` tanpa `= null`) sebelum seluruh properti optional (`?T = null`).
5. **PHPDoc Generics Larastan Level 8 & `toArray()`**: Menulis docblock `@param` hanya ketika ada properti bertipe `array` (`array<int, T>`, `array<string, array<int, string>>` untuk `additionalProperties`, `array<string, mixed>` untuk inline object disertai warning deskriptif agar memakai named schema) serta method `toArray(): array` yang lolos PHPStan Level 8 & Pint.
6. **Cleanup Stale Files**: Otomatis menghapus file `*.php` lama di `backend/app/DTOs/Generated/` yang tidak lagi ada di `shared/openapi.json` (tetap menjaga `.gitkeep`).
7. **Unit & Integration Test Suite Node**: Menambahkan `scripts/generate-php-dto.test.mjs` berbasis `node:test` yang menguji fixture kompleks, `php -l`, eksekusi runtime PHP `toArray()`, stale cleanup, serta `phpstan` Level 8 dan `pint --test` pada output hasil generate di temp directory.
8. **Regenerasi DTO Eksisting**: Meregenerasi `CreateReservationDto.php` dan `ReservationDto.php` di `backend/app/DTOs/Generated/` dari `shared/openapi.json` eksisting.

- **Migrasi DB**: Tidak ada.
- **Deviasi / Penyesuaian terhadap rencana**:
  - Ikut meregenerasi 2 file DTO eksisting (`CreateReservationDto.php`, `ReservationDto.php`) dari `shared/openapi.json` saat ini agar konsisten dengan output generator terbaru dan tervalidasi langsung oleh PHPStan Level 8 & Pint.

---

## 2. Daftar File yang Ditambah / Diubah / Dihapus

### Ditambah (1 file)
- `scripts/generate-php-dto.test.mjs`

### Diubah (3 file)
- `scripts/generate-php-dto.mjs`
- `backend/app/DTOs/Generated/CreateReservationDto.php`
- `backend/app/DTOs/Generated/ReservationDto.php`

### Dihapus
- Tidak ada.

---

## 3. Perubahan Kontrak API, DTO, Migrasi & Environment

- **Pipeline Kontrak DTO (`DG-6`)**:
  - `node scripts/generate-php-dto.mjs` (dan `make generate-dto`) kini mendukung penuh OpenAPI 3.0.3 kompleks dari `shared/openapi.json` (termasuk `$ref` nested object & array of `$ref`, `allOf`, `nullable`, `additionalProperties`, parameter ordering PHP 8.3+, PHPDoc generics Larastan Level 8, `toArray()`, serta auto-cleanup stale DTO files).
  - Tidak ada perubahan endpoint API HTTP, tidak ada penambahan package npm, tidak ada migrasi database, dan tidak ada perubahan variabel `.env`.

---

## 4. Hasil Verifikasi & Gate Lulus

| Gate / Pengujian | Lingkungan | Perintah | Hasil |
| :--- | :--- | :--- | :--- |
| **DTO Generator Tests (`node:test`)** | Host Node `v24.18.0` + PHP `8.5.4` + PHPStan + Pint | `node --test scripts/generate-php-dto.test.mjs` | **PASS** — 2/2 suites passed (termasuk `php -l`, runtime `toArray()`, PHPStan Level 8, & Pint pada complex fixture) |
| **DTO Generator Execution** | Host Node `v24.18.0` | `node scripts/generate-php-dto.mjs` | **PASS** — `ReservationDto.php` & `CreateReservationDto.php` valid |
| **Static Analysis (PHPStan / Larastan Level 8)** | Host PHP `8.5.4` | `cd backend && vendor/bin/phpstan analyse` | **PASS** — `[OK] No errors` (161 files) |
| **Code Style (Laravel Pint)** | Host PHP `8.5.4` | `cd backend && vendor/bin/pint --test` | **PASS** — 265 files, 0 diff |
| **PHPUnit Full Suite** (Regression) | Docker `php:8.4-cli-alpine` (`pdo_sqlite`) | `docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd)/backend:/app" -w /app php:8.4-cli-alpine vendor/bin/phpunit` | **PASS** — 319 tests, 1,138 assertions, 0 failures, 4 pre-existing skipped |

---

## 5. Catatan Handoff & Follow-Up Lintas Bot

1. **Decision Gate `DG-6` (Opsi A)**:
   - Implementasi generator PHP DTO untuk `DG-6` telah tuntas dan terverifikasi terhadap PHPStan Level 8 serta Laravel Pint.
2. **Sinkronisasi OpenAPI Lintas Bot (`Frontend` → `Backend`)**:
   - Setelah bot `Frontend` menyelesaikan `FE-1.4` ([`../../plan/frontend/008-fe-openapi-sync-api-v1.md`](../../plan/frontend/008-fe-openapi-sync-api-v1.md)) dengan `shared/openapi.json` lengkap (named schemas), bot `Backend` siap menjalankan `make generate-dto` untuk menghasilkan seluruh `*Dto.php` domain dan memverifikasi parity penuh pada [`../../plan/backend/024-be-openapi-dto-parity-security-verify-gate.md`](../../plan/backend/024-be-openapi-dto-parity-security-verify-gate.md) (`BE-6.2`).
