# 021 — [BE-5.4] AWS S3 Presigned Upload (`POST /api/v1/media/presign`) & Local Fallback

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `BE-5.4` |
| **Fase** | Fase 5 — Modul Payment Midtrans, Profile, Media S3 & Analytics Admin |
| **Owner Bot** | `Backend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`004-be-rbac-roles-portal-isolation-middleware.md`](./004-be-rbac-roles-portal-isolation-middleware.md) (`BE-0.4`), [`005-be-auth-refactor-envelope-snake-case-identifier.md`](./005-be-auth-refactor-envelope-snake-case-identifier.md) (`BE-1.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Frontend` (`FE-5.5` `M18b2`, `FE-6.1` `A16b`, `FE-6.6` `A14b`), `Deploy` (env AWS S3) |
| **Referensi** | `backend/composer.json`, `backend/config/filesystems.php`, `backend/.env.example`, [`docs/PRD.md`](../../PRD.md#51-monorepo-and-stack-architecture), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#h-profileschemats--analyticsschemats-locked--partial-profile--named-analytics-schemas) |
| **Pasangan Result** | `docs/result/backend/021-be-media-presigned-s3-upload.md` |

---

## Tujuan & Konteks Singkat

Menambahkan dukungan AWS S3 (`league/flysystem-aws-s3-v3`) dan endpoint `POST /api/v1/media/presign` agar frontend dapat mengunggah foto avatar customer/staf (`M18b2`/`A16b`) dan foto hidangan menu (`A14b`) secara aman (maks. 5 MB, hanya JPEG/PNG/WebP) langsung ke S3 melalui presigned PUT URL, dilengkapi fallback signed local upload endpoint untuk pengembangan lokal tanpa kredensial AWS.

## Scope & Non-Scope

### In Scope
- Pemasangan dependency `league/flysystem-aws-s3-v3` di `backend/composer.json`.
- Konfigurasi disk upload media (`MEDIA_UPLOAD_DISK=s3|local` di `config/filesystems.php` & `.env.example`).
- PHP 8.3 Backed Enum `MediaUploadContext`: `avatar`, `menu_dish`, `floor_plan`.
- Service `MediaPresignServiceInterface` + implementasi:
  - `S3MediaPresignService`: menggunakan `Storage::disk('s3')->temporaryUploadUrl($key, now()->addMinutes(10), ['ContentType' => $contentType])` untuk menghasilkan `upload_url`, `public_url` (berbasis `AWS_URL` atau bucket S3 URL), dan `key`.
  - `LocalSignedMediaPresignService`: fallback aman saat `MEDIA_UPLOAD_DISK=local` menggunakan Laravel `URL::temporarySignedRoute('media.local-upload', now()->addMinutes(10), ...)` + endpoint `PUT /api/v1/media/local-upload/{key}` (hanya aktif saat disk `local`, memvalidasi signature & max size 5 MB, menyimpan ke disk `public`).
- Endpoint `POST /api/v1/media/presign` (`auth:sanctum`, `throttle:30,1`):
  - Validasi `MediaUploadPresignRequest`:
    - `context`: `avatar | menu_dish | floor_plan`
    - `file_name`: string max 180 (disanitasi ekstensi, menolak path traversal `../`)
    - `content_type`: `image/jpeg | image/png | image/webp`
    - `file_size_bytes`: integer `1 .. 5242880` (maks 5 MB sesuai `M18b2`/`A14b`/`A16b`)
  - **Otorisasi Konteks**:
    - `avatar`: diizinkan untuk semua user login (`customer`, `host`, `staff`, `admin`).
    - `menu_dish` & `floor_plan`: **hanya** untuk staff (`$user->isStaff()`); `customer` ditolak **`403 FORBIDDEN`**.
  - Format object key: `uploads/{context}/{YYYY}/{MM}/{uuid}.{ext}` (ekstensi diturunkan dari `content_type`, bukan mentah dari `file_name`!).
- Feature tests untuk MIME validation, > 5 MB rejection (`422`), customer ditolak pada `menu_dish`/`floor_plan` (`403`), staff sukses pada semua konteks (`200`), dan fallback local signed upload.

### Out of Scope / Non-Scope
- Image resizing / thumbnail worker asinkron (tidak diperlukan v1; frontend melakukan crop/preview 1:1 sebelum upload).

## Target File

- **Create**:
  - `backend/app/Modules/Profile/Domain/Enums/MediaUploadContext.php`
  - `backend/app/Modules/Profile/Application/Contracts/MediaPresignServiceInterface.php`
  - `backend/app/Modules/Profile/Application/DTO/PresignedUploadDTO.php`
  - `backend/app/Modules/Profile/Infrastructure/Services/S3MediaPresignService.php`
  - `backend/app/Modules/Profile/Infrastructure/Services/LocalSignedMediaPresignService.php`
  - `backend/app/Modules/Profile/Infrastructure/Http/Controllers/MediaUploadController.php`
  - `backend/app/Modules/Profile/Infrastructure/Http/Requests/MediaUploadPresignRequest.php`
  - `backend/tests/Feature/Profile/MediaPresignUploadTest.php`
- **Modify**:
  - `backend/composer.json` & `backend/composer.lock` *(tambah `league/flysystem-aws-s3-v3`)*
  - `backend/config/filesystems.php`
  - `backend/.env.example`
  - `backend/app/Modules/Profile/Infrastructure/Providers/ProfileModuleServiceProvider.php`
  - `backend/app/Modules/Profile/Infrastructure/Routes/profile.php`

## Kontrak Data, API & Keamanan

- **Endpoint API**:
  - `POST /api/v1/media/presign` (`auth:sanctum`, `throttle:30,1`)
  - Response `200 OK` (`MediaUploadPresignResponseSchema`):
    ```json
    {
      "status": "success",
      "message": "Presigned upload URL generated",
      "data": {
        "upload_url": "https://...",
        "public_url": "https://...",
        "key": "uploads/avatar/2026/12/550e8400-e29b-41d4-a716-446655440000.webp"
      }
    }
    ```
- **Keamanan**:
  - Ekstensi file selalu dipetakan dari whitelist `content_type` (`image/jpeg → jpg`, `image/png → png`, `image/webp → webp`) — mencegah upload `.php`/`.svg`/`.html` (XSS/RCE).
  - Tolak `file_size_bytes > 5242880` (`5 * 1024 * 1024`) dan batasi konteks `menu_dish`/`floor_plan` khusus staf.

## Spesifikasi Teknis Detail

1. Instal `league/flysystem-aws-s3-v3` di `backend/` via `composer require`.
2. Bind `MediaPresignServiceInterface` berdasarkan `config('filesystems.media_upload_disk', 'local')`.
3. Pastikan `S3MediaPresignService` menggunakan `Storage::disk('s3')->temporaryUploadUrl(...)` dengan TTL 10 menit dan header `ContentType` terkunci.
4. Uji `MediaPresignUploadTest` pada driver `local` (termasuk real PUT ke signed URL pada `Storage::fake('public')`) dan mock test untuk `S3MediaPresignService`.

## Acceptance Criteria

- [ ] `POST /api/v1/media/presign` mengembalikan `upload_url`, `public_url`, dan `key` valid sesuai `MediaUploadPresignResponseSchema`.
- [ ] File > 5 MB atau MIME `application/pdf`/`image/svg+xml` ditolak `422 VALIDATION_ERROR`.
- [ ] Customer ditolak `403 FORBIDDEN` untuk `context = menu_dish` maupun `floor_plan`, tetapi diizinkan untuk `context = avatar`.

## Verifikasi & Gate Lulus

```bash
cd backend && php artisan test --filter="MediaPresignUploadTest" && vendor/bin/phpstan analyse && vendor/bin/pint --test
```

- **Gate Lulus**: Seluruh test presign, validasi MIME/size, & RBAC konteks hijau; PHPStan Level 8 0 error; Pint 0 diff.
