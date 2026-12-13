# 003 — [BE-0.3] Upgrade Penuh `scripts/generate-php-dto.mjs` (`$ref`, `nullable`, Sorting, Larastan PHPDoc & Stale Cleanup)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-0.3` |
| **Fase** | Fase 0 — Fondasi Core, Feature Flags, Kontrak Error & Generator DTO |
| **Owner Bot** | `Backend` *(Kolaborasi kontrak dengan `Frontend`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | — *(Dapat paralel dengan `BE-0.1` dan `BE-0.2`)* |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-6` [Locked]**, `Frontend` (`FE-1.1`–`FE-1.4` — konvensi named schemas untuk nested objects pada `shared/openapi.json`) |
| **Referensi** | `scripts/generate-php-dto.mjs`, `shared/openapi.json`, `backend/app/DTOs/Generated/`, `backend/phpstan.neon` (Level 8), `Makefile` (`make generate-dto`), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#31-keselarasan-kontrak-api--konvensi-backend-aktual) |
| **Pasangan Result** | `docs/result/backend/003-be-upgrade-php-dto-generator.md` |

---

## Tujuan & Konteks Singkat

Meng-upgrade `scripts/generate-php-dto.mjs` secara menyeluruh sesuai keputusan terkunci **`DG-6`** agar generator mampu mengonversi seluruh skema OpenAPI 3.0.3 kompleks dari `shared/openapi.json` menjadi PHP 8.3 `readonly class` DTO di `backend/app/DTOs/Generated/` yang valid secara sintaks, aman terhadap aturan PHP 8.3 constructor parameter ordering, 100% lolos **Larastan/PHPStan Level 8**, dan otomatis membersihkan file hasil generate lama (*stale files*).

## Scope & Non-Scope

### In Scope
- Upgrade `scripts/generate-php-dto.mjs` dengan 6 kapabilitas inti:
  1. **Resolusi `$ref`**: Properti yang merujuk `#/components/schemas/Foo` dipetakan ke type hint class `FooDto` (atau scalar/enum jika schema target bukan `object`); array dengan `items.$ref` dipetakan ke `array` dengan PHPDoc `list<FooDto>` / `array<int, FooDto>`.
  2. **Dukungan `nullable` OpenAPI 3.0.3**: Mendukung `nullable: true` maupun pola `oneOf`/`anyOf` dengan `{ type: 'null' }`; menghasilkan type hint `?T` dan nilai default `= null` bila optional.
  3. **Sorting Parameter Constructor**: Otomatis mengurutkan seluruh properti **required** (tanpa default `= null`) sebelum seluruh properti **optional** (dengan default `= null`) agar tidak memicu deprecation/fatal error PHP 8.3 (`Optional parameter before required parameter`).
  4. **PHPDoc Generics untuk Larastan Level 8**: Menghasilkan docblock `@param` lengkap untuk setiap properti bertipe `array` (mis. `array<int, string>`, `array<int, PreorderLineItemDto>`, `array<string, array<int, string>>`, `array<string, mixed>`) serta method helper `toArray(): array` yang juga typed aman Level 8.
  5. **Penanganan Inline Nested Object & Named Schemas**: Jika menemukan inline nested object yang belum diberi nama, generator memetakan aman ke `array<string, mixed>` sambil mencetak warning deskriptif agar named schema didaftarkan; mendokumentasikan daftar named schemas resmi (`ReservationTableSummary`, `ReservationGuestInfo`, `ReservationPricingSummary`, `DashboardRevenueSummary`, `DailyRevenuePoint`, `TodayBookingsSummary`, `TopPreorderedDish`) sebagai panduan sinkronisasi dengan `FE-1.3`/`FE-1.4`.
  6. **Cleanup Stale Files**: Menghapus file `*Dto.php` lama di `backend/app/DTOs/Generated/` yang tidak lagi memiliki pasangan schema di `shared/openapi.json` (menjaga `.gitkeep` bila ada).
- Pembuatan unit/fixture test Node (`scripts/__tests__/generate-php-dto.test.mjs` atau skrip verifikasi dry-run) dengan fixture OpenAPI kompleks (`$ref`, `nullable`, optional-before-required, array of `$ref`, `additionalProperties`, stale file cleanup) yang dilanjutkan uji `php -l` dan `vendor/bin/phpstan analyse`.

### Out of Scope / Non-Scope
- Mengubah file di `frontend/src/schemas/` atau `frontend/scripts/generate-openapi.ts` (wewenang bot `Frontend` pada `FE-1.1`–`FE-1.4`).
- Regenerasi massal terhadap `shared/openapi.json` final sebelum `FE-1.4` selesai (verifikasi integrasi penuh dilakukan pada [`BE-6.2`](./024-be-openapi-dto-parity-security-verify-gate.md)).

## Target File

- **Modify**:
  - `scripts/generate-php-dto.mjs`
- **Create**:
  - `scripts/generate-php-dto.test.mjs` *(Node built-in `node:test`, tanpa dependency baru)*

## Kontrak Data, API & Keamanan

- **Kompatibilitas Pipeline**: Harus tetap berjalan via `node scripts/generate-php-dto.mjs` dan `make generate-dto` tanpa menambah package npm baru di root.
- **Konvensi Penamaan**:
  - Schema `AuthUser` → `App\DTOs\Generated\AuthUserDto`.
  - Properti tetap mempertahankan penamaan persis dari OpenAPI (`snake_case` pada skema v1) dan format kode mengikuti Laravel Pint (`declare(strict_types=1);`, trailing comma, indent 4 spasi).
- **Decision Gates**: Mengunci dan menyelesaikan **`DG-6`**.

## Spesifikasi Teknis Detail

1. Refactor parser schema di `scripts/generate-php-dto.mjs` agar mengklasifikasi schema top-level: skip non-object alias atau generate class hanya untuk `type === 'object'` (termasuk `allOf` merge sederhana bila muncul dari `zod-to-openapi`).
2. Implementasikan `resolveType(propSchema, allSchemas)` untuk:
   - `$ref` → `{ phpType: `${refName}Dto`, phpDocType: `${refName}Dto` }` (jika target schema adalah `object`), atau tipe primitif target (jika target schema adalah enum string).
   - `nullable: true` atau `anyOf`/`oneOf` mengandung `null` → tandai `isNullable = true`.
   - `array` → cek `items` (`$ref`, `string`, `integer`, `number`, `boolean`, `object`) untuk membentuk PHPDoc `array<int, T>`.
   - `object` dengan `additionalProperties` (mis. `ApiError.errors`) → `array<string, array<int, string>>` atau `array<string, mixed>`.
3. Urutkan properti: `[...requiredProps, ...optionalProps]`. Properti required dengan `nullable: true` memakai `?T` tanpa default (atau `= null` hanya untuk properti optional) agar urutan parameter selalu valid di PHP 8.3.
4. Hanya tulis PHPDoc block pada `__construct` bila ada minimal satu parameter bertipe `array` (agar tidak ada docblock redundan untuk Larastan/Pint).
5. Sebelum menulis file baru, kumpulkan set `expectedFiles`, lalu hapus seluruh `*.php` di `outputDir` yang tidak ada di `expectedFiles` (stale cleanup).
6. Tulis test `node --test scripts/generate-php-dto.test.mjs` memakai temp directory (tidak mengotori repo) dan jalankan `php -l` atas output generated-nya.

## Acceptance Criteria

- [ ] `node --test scripts/generate-php-dto.test.mjs` lulus 100% mencakup `$ref`, `nullable`, sorting required-before-optional, PHPDoc generics, dan stale file cleanup.
- [ ] Output `node scripts/generate-php-dto.mjs` terhadap `shared/openapi.json` eksisting lolos `php -l`, `vendor/bin/phpstan analyse` (Level 8), dan `vendor/bin/pint --test`.
- [ ] Stale files otomatis terhapus saat schema dihapus dari OpenAPI.

## Verifikasi & Gate Lulus

```bash
node --test scripts/generate-php-dto.test.mjs && node scripts/generate-php-dto.mjs && cd backend && vendor/bin/phpstan analyse app/DTOs/Generated && vendor/bin/pint --test app/DTOs/Generated
```

- **Gate Lulus**: Generator lulus seluruh test kasus kompleks, 0 PHP syntax error, 0 PHPStan Level 8 error, 0 Pint diff.
