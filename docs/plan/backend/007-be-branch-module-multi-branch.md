# 007 — [BE-2.1] Modul `Branch` Multi-Cabang (`senopati`, `kemang`, `pik2`) & `GET /api/v1/branches`

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-2.1` |
| **Fase** | Fase 2 — Modul Master & Katalog Multi-Branch: Branch, Menu & Voucher |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`001-be-feature-flags.md`](./001-be-feature-flags.md) (`BE-0.1`), [`002-be-api-response-exceptions-hardening.md`](./002-be-api-response-exceptions-hardening.md) (`BE-0.2`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-1` [Locked]** (3 cabang `senopati`, `kemang`, `pik2`, default `'senopati'`, kontrol visibilitas via `featureEnabled('multi_branch')`), `Frontend` (`FE-1.2` `branch.schema.ts`, `FE-4.1` `M1`) |
| **Referensi** | `backend/bootstrap/app.php`, `backend/config/modules.php`, [`docs/PRD.md`](../../PRD.md#12-branch-strategy-dg-1-locked), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#c-branchschemats--menuschemats-locked--dg-1-dg-5-per-cabang) |
| **Pasangan Result** | `docs/result/backend/007-be-branch-module-multi-branch.md` |

---

## Tujuan & Konteks Singkat

Membangun modul domain **`Branch`** sebagai fondasi relasi multi-cabang (`senopati`, `kemang`, `pik2`) yang menjadi acuan foreign key `branch_id` bagi seluruh modul `Menu`, `FloorPlan`, `Voucher`, `Reservation`, dan `Analytics`, sekaligus mengekspos endpoint publik `GET /api/v1/branches` yang mematuhi feature flag `multi_branch` (`DG-1`).

## Scope & Non-Scope

### In Scope
- Pembuatan modul `backend/app/Modules/Branch/` mengikuti pola arsitektur Modular Monolith eksisting (`Application`, `Database`, `Infrastructure`), didaftarkan di `bootstrap/app.php` dan `config/modules.php`.
- Migration tabel `branches`:
  - `id` (`string(32)`, primary key — `'senopati'`, `'kemang'`, `'pik2'`)
  - `name` (`string(120)`)
  - `tagline` (`string(200)`)
  - `address` (`string(255)`)
  - `city` (`string(80)`)
  - `rating` (`decimal(2, 1)`, default `4.8`)
  - `open_time` (`string(5)`, default `'11:00'`) & `close_time` (`string(5)`, default `'23:00'`)
  - `open_hours` (`string(40)`, mis. `'11:00–23:00'`)
  - `closing_label` (`string(60)`, mis. `'Open until 23:00'`)
  - `whatsapp_concierge` (`string(25)`)
  - `hero_image_url` (`string(500)`)
  - `is_default` (`boolean`, default `false`)
  - `is_active` (`boolean`, default `true`)
  - `sort_order` (`unsignedTinyInteger`, default `0`)
  - `timestamps`
- `BranchFactory` & `BranchSeeder` (idempotent `updateOrCreate` untuk 3 cabang `.figcraft`: `senopati` [`is_default = true`], `kemang`, `pik2`).
- `BranchRepositoryInterface` + `BranchRepository` (kontrak lintas modul agar `Menu`/`FloorPlan`/`Reservation` memvalidasi `branch_id` tanpa menembus model secara langsung, sesuai ADR-0001).
- Endpoint `GET /api/v1/branches` (`BranchController@index`, `BranchResource`):
  - Jika `featureEnabled('multi_branch') === true`: kembalikan seluruh cabang aktif (`is_active = true`) terurut berdasarkan `sort_order`.
  - Jika `featureEnabled('multi_branch') === false`: hanya kembalikan cabang default (`id = config('booking.default_branch_id', 'senopati')`).

### Out of Scope / Non-Scope
- Admin CRUD cabang (tidak ada pada cakupan Admin `A0–A18` v1).
- Seeder menu & floor plan per cabang (dikerjakan pada modul masing-masing & [`BE-6.1`](./023-be-dinebook-demo-seeder-postv1-guards.md)).

## Target File

- **Create**:
  - `backend/app/Modules/Branch/Database/Migrations/2026_12_23_000003_create_branches_table.php`
  - `backend/app/Modules/Branch/Database/Factories/BranchFactory.php`
  - `backend/app/Modules/Branch/Database/Seeders/BranchSeeder.php`
  - `backend/app/Modules/Branch/Infrastructure/Models/Branch.php`
  - `backend/app/Modules/Branch/Infrastructure/Repositories/BranchRepositoryInterface.php`
  - `backend/app/Modules/Branch/Infrastructure/Repositories/BranchRepository.php`
  - `backend/app/Modules/Branch/Application/Actions/GetActiveBranchesAction.php`
  - `backend/app/Modules/Branch/Infrastructure/Http/Controllers/BranchController.php`
  - `backend/app/Modules/Branch/Infrastructure/Http/Resources/BranchResource.php`
  - `backend/app/Modules/Branch/Infrastructure/Providers/BranchModuleServiceProvider.php`
  - `backend/app/Modules/Branch/Infrastructure/Routes/branches.php`
  - `backend/tests/Feature/Branch/BranchEndpointTest.php`
- **Modify**:
  - `backend/bootstrap/app.php` *(registrasi `BranchModuleServiceProvider`)*
  - `backend/config/modules.php` *(tambah `Branch.enabled => true`)*

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `GET /api/v1/branches` *(Public, `throttle:120,1`)*
  - Payload item pada `data[]` sesuai persis `BranchSchema`: `id`, `name`, `tagline`, `address`, `city`, `rating` (float), `open_hours`, `closing_label`, `whatsapp_concierge`, `hero_image_url`.
- **Feature Flag**: `featureEnabled('multi_branch')` mengontrol apakah 3 cabang atau hanya cabang default `'senopati'` yang dikembalikan.
- **Decision Gates**: Mengunci `DG-1` di lapisan database & API.

## Spesifikasi Teknis Detail

1. Buat model `Branch` dengan `public $incrementing = false; protected $keyType = 'string';`, `$fillable` lengkap, dan cast `rating => 'float'`, `is_default => 'boolean'`, `is_active => 'boolean'`.
2. Buat `BranchRepositoryInterface` dengan method `getVisibleBranches(bool $multiBranchEnabled): Collection`, `findActiveById(string $branchId): ?Branch`, dan `resolveBranchIdOrDefault(?string $branchId): string`.
3. Buat `BranchResource` memetakan persis 10 field `BranchSchema` (`snake_case`).
4. Daftarkan `BranchModuleServiceProvider` di `bootstrap/app.php` dan `config/modules.php`.
5. Tulis feature test memverifikasi: (a) `multi_branch = true` mengembalikan 3 cabang terurut; (b) `multi_branch = false` hanya mengembalikan `'senopati'`; (c) cabang `is_active = false` tidak pernah tampil.

## Acceptance Criteria

- [ ] `GET /api/v1/branches` mengembalikan `200 OK` dengan envelope `ApiResponse::success` dan seluruh field cocok dengan `BranchSchema`.
- [ ] Toggle `config(['features.multi_branch' => false])` secara dinamis membatasi hasil ke 1 cabang default (`senopati`).
- [ ] `BranchRepositoryInterface` siap di-inject oleh modul domain lain (`Menu`, `FloorPlan`, `Voucher`, `Reservation`, `Analytics`).

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="BranchEndpointTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Feature test Branch 100% hijau, PHPStan Level 8 0 error, Pint 0 diff.
