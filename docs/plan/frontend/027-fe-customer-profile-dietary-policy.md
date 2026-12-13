# 027 — [FE-5.5] Customer Profile, Dark Mode, Avatar Upload, Vouchers, Dietary, Help & Policy (`M18–M18f`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-5.5` |
| **Fase** | Fase 5 — Checkout Midtrans, Customer Auth & Self-Service Management |
| **Owner Bot** | `Frontend` *(Konsumsi API `Backend` via mock dulu; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`011-fe-atoms-display-overlays-upload.md`](./011-fe-atoms-display-overlays-upload.md) (`FE-2.2`), [`025-fe-customer-auth-flows.md`](./025-fe-customer-auth-flows.md) (`FE-5.3`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`GET/PATCH /profile`, `GET/PUT /profile/dietary`, `POST /media/presign` — mock dulu), **`DG-1` [Locked by Owner]** (`branch_id` fleksibel default `'senopati'`), **`DG-2` [Locked by Owner]** (copy `M18f` wajib dikunci ke **hold 15 menit, batal gratis ≥ 24 jam / `< 24 jam` fee 50%, reschedule H-24 max 1x**) |
| **Referensi** | `.figcraft` `M18–M18f`, `M18b2`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/027-fe-customer-profile-dietary-policy.md` |

---

## Tujuan & Konteks Singkat

Membangun seluruh rangkaian layar Profil Customer (`/profile/*`), termasuk switch Dark Mode (`useTheme()`), reusable hook `useMediaUpload()` berbasis S3 presigned URL (yang juga dipakai Admin pada Fase 6), manajemen preferensi diet (prefill otomatis ke `M4c`), daftar voucher, info cabang/bantuan (`M18e`), dan halaman Policy (`M18f`) yang 100% tersinkron dengan keputusan final **`DG-2` [Locked by Owner]**.

## Scope & Non-Scope

### In Scope
- API & hooks profil + unggah media (`profile.api.ts`, `use-profile.ts`, `use-media-upload.ts`).
- 6 halaman: `ProfilePage` (`M18`), `EditProfilePage` (`M18b` + `M18b2`), `MyVouchersPage` (`M18c`), `DietaryPreferencesPage` (`M18d`), `HelpBranchesPage` (`M18e`), `PolicyPage` (`M18f`).
- Component test `profile-page.test.tsx`.

### Out of Scope / Non-Scope
- Staff Profile `A16` / `A16b` (dikerjakan pada [`FE-6.1`](./028-fe-admin-staff-login-profile.md) dengan me-reuse `useMediaUpload`).

## Target File

- **Create**:
  - `frontend/src/features/profile/api/profile.api.ts`
  - `frontend/src/features/profile/hooks/use-profile.ts`
  - `frontend/src/features/profile/hooks/use-media-upload.ts`
  - `frontend/src/features/profile/pages/profile-page.tsx`
  - `frontend/src/features/profile/pages/edit-profile-page.tsx`
  - `frontend/src/features/profile/pages/my-vouchers-page.tsx`
  - `frontend/src/features/profile/pages/dietary-preferences-page.tsx`
  - `frontend/src/features/profile/pages/help-branches-page.tsx`
  - `frontend/src/features/profile/pages/policy-page.tsx`
  - `frontend/src/features/profile/__tests__/profile-page.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API (Locked — Mock paralel dgn BE)**: `GET /api/v1/profile`, `PATCH /api/v1/profile` *(partial update, termasuk `avatar_url` nullable & `birthday`)*, `GET/PUT /api/v1/profile/dietary`, `POST /api/v1/media/presign`, `GET /api/v1/vouchers`, `GET /api/v1/branches`.
- **Skema DTO Terkait**: **`CustomerProfileResponseSchema`**, `UpdateCustomerProfileRequestSchema` (partial + `avatar_url`), `DietaryPreferencesSchema` (`DietaryTagEnum` `snake_case`), `MediaUploadPresignRequestSchema`, `MediaUploadPresignResponseSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#h-profileschemats--analyticsschemats-locked--partial-profile--named-analytics-schemas).
- **Desain `.figcraft`**: `M18`, `M18b`, `M18b2`, `M18c`, `M18d`, `M18e`, `M18f`.
- **Decision Gates**:
  - **`DG-1` [Locked by Owner]**: Informasi cabang di `M18e` mendukung 3 cabang (`Senopati`, `Kemang`, `PIK 2`) dengan default `'senopati'` dan kontrol feature flag.
  - **`DG-2` [Locked by Owner]**: Copy pada **`M18f` (Policy)** WAJIB menampilkan aturan final PRD/ADR-0002 dari `constants.ts` (**hold 15 menit**, **batal gratis ≥ 24 jam**, **`< 24 jam` fee 50%**, **reschedule H-24 max 1x**) — bukan copy 10 menit / 2 jam / 1 jam dari mockup.

## Spesifikasi Teknis Detail

1. `ProfilePage` (`M18`): header avatar, nama, tier (`Gold Member`), switch **Dark Mode** terhubung ke `useTheme()`, menu navigasi ke Edit Profile, My Vouchers, Dietary Preferences, Help & Branches, Reservation & Refund Policy, dan tombol Sign Out (atau CTA Login jika guest).
2. `EditProfilePage` (`M18b`) + `M18b2`: form profil (`react-hook-form` + Zod; kirim partial payload ke `PATCH /api/v1/profile`, termasuk `birthday` dan `avatar_url: null` saat hapus foto) + `BottomSheet`/`Dialog` ganti/hapus foto menggunakan `useMediaUpload()` (flow: `POST /api/v1/media/presign` → `PUT` ke `upload_url` → `PATCH /api/v1/profile` dengan `avatar_url: public_url`).
3. `DietaryPreferencesPage` (`M18d`): chip preferensi berbasis `DietaryTagEnum` (`snake_case`: `halal`, `no_peanuts`, `vegetarian`, `gluten_free`, `dairy_free`, `no_seafood`, dsb.) + catatan tambahan max 250 char (otomatis di-prefill saat masuk `M4c` Kitchen Notes jika user login).
4. `HelpBranchesPage` (`M18e`): info 3 cabang, jam buka, link WhatsApp concierge (selaras `DG-1` Locked).
5. `PolicyPage` (`M18f`): copy aturan hold, deposit, cancel, dan reschedule yang **100% sinkron dengan `constants.ts` (`DG-2` Locked: hold 15 menit, batal gratis ≥ 24 jam / `< 24 jam` fee 50%, reschedule H-24 max 1x)** agar tidak ada kontradiksi antar layar.

## Acceptance Criteria

- [ ] Upload avatar memvalidasi format & batas 5 MB sebelum request presign.
- [ ] Angka policy di `M18f` diambil dari `constants.ts` (single source of truth) dan sesuai keputusan final `DG-2`.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/profile/__tests__/profile-page.test.tsx && npm run verify
```

- **Gate Lulus Fase 5**: End-to-end journey customer dari pembayaran → E-Ticket QR → lookup → cancel/reschedule → profile berjalan mulus di Light & Dark mode pada 3 breakpoint.
