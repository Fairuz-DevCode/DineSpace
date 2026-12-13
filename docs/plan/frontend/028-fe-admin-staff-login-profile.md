# 028 — [FE-6.1] Staff Portal Login, Session Expiry & Staff Profile (`A0`, `A16`, `A16b`, `AE5`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-6.1` |
| **Fase** | Fase 6 — Portal Admin / Staff (`A0–A18`, `AE1–AE5`, `AS1–AS8`) |
| **Owner Bot** | `Frontend` *(Integrasi `/api/v1/auth/login` `Backend`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`017-fe-routing-admin-portal-guards.md`](./017-fe-routing-admin-portal-guards.md) (`FE-3.3`), [`027-fe-customer-profile-dietary-policy.md`](./027-fe-customer-profile-dietary-policy.md) (`FE-5.5` — reuse `useMediaUpload`) |
| **Dependensi Lintas Bot & Decision Gates** | `Backend` (`POST /auth/login` sudah ada — cek field `role`, `staff_code`, `assigned_branch_id`, `current_shift`; `POST /media/presign` mock dulu), **`DG-1` [Locked by Owner]** (`assigned_branch_id` default `'senopati'`), **`DG-4` [Locked by Owner]** (Admin v1 `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1) |
| **Referensi** | `.figcraft` `A0`, `A16`, `A16b`, `AE5`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/028-fe-admin-staff-login-profile.md` |

---

## Tujuan & Konteks Singkat

Mengimplementasikan halaman login staf (`A0`) yang terintegrasi dengan `POST /api/v1/auth/login` dan melakukan verifikasi ketat role staf (`admin|staff|host`), menampilkan banner `AE5` saat sesi berakhir (`?reason=expired`), serta halaman profil staf (`A16`, `A16b`) dengan Dark Mode toggle, upload foto profil, dan logout terisolasi dari sesi customer.

## Scope & Non-Scope

### In Scope
- Pembuatan `StaffLoginPage` (`A0` + `AE5`) dan `StaffProfilePage` (`A16`, `A16b`).
- Verifikasi role staf sebelum menyimpan ke `useAuthStore.setAdminSession()`.
- Reuse `useMediaUpload()` dari `FE-5.5` untuk unggah foto profil staf (`A16b`).
- Component test `staff-login.test.tsx`.

### Out of Scope / Non-Scope
- Dashboard Analytics (`A1` dikerjakan pada [`FE-6.2`](./029-fe-admin-dashboard-analytics.md)).
- Customer Auth (`M7–M9` dikerjakan pada [`FE-5.3`](./025-fe-customer-auth-flows.md)).

## Target File

- **Create**:
  - `frontend/src/features/admin/auth/pages/staff-login-page.tsx`
  - `frontend/src/features/admin/profile/pages/staff-profile-page.tsx`
  - `frontend/src/features/admin/auth/__tests__/staff-login.test.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**:
  - `[EXISTING BE]`: `POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me` *(mock saat `VITE_USE_MOCK=true`)*.
  - `[MOCK DULU / BUTUH BE]`: `POST /api/v1/media/presign`.
- **Skema DTO Terkait**: `StaffLoginRequestSchema`, `AuthUserSchema`, `AuthSessionResponseSchema`, `MediaUploadPresignRequestSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md).
- **Desain `.figcraft`**: `A0` (Staff Portal Login), `A16` (Staff Profile), `A16b` (Photo Sheet), `AE5` (Session Expired).
- **Decision Gates**: **`DG-1` [Locked by Owner]** (`assigned_branch_id` default `'senopati'`), **`DG-4` [Locked by Owner]** (cakupan Admin v1 `.figcraft` `A0–A18`; Waitlist, Shift CRUD, & Table Coordinate CRUD di Post-v1).

## Spesifikasi Teknis Detail

1. `StaffLoginPage` (`A0`): form `email + password` terintegrasi langsung ke endpoint live `POST /api/v1/auth/login` (atau mock saat `VITE_USE_MOCK=true`), verifikasi role staf (`admin|staff|host`), simpan ke `useAuthStore.setAdminSession()`. Jika URL memuat `?reason=expired`, tampilkan `AlertInlineBanner` `AE5`.
2. `StaffProfilePage` (`A16`, `A16b`): tampilkan avatar + sheet ganti foto (`A16b`), nama, `staff_code` (`STF-014`), cabang tugas (`Senopati` / `assigned_branch_id` default `'senopati'` sesuai `DG-1` Locked), shift aktif (`Dinner · 17–23`), toggle Dark Mode, shortcut ke `/admin/vouchers` (Voucher Control), dan tombol Logout staf.

## Acceptance Criteria

- [ ] Login dengan akun `customer` ditolak masuk ke portal staf dengan pesan error jelas.
- [ ] Logout staf membersihkan `adminSession` tanpa menghapus `clientSession` atau keranjang customer.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/features/admin/auth/__tests__/staff-login.test.tsx && npm run verify
```

- **Gate Lulus**: Component test `staff-login.test.tsx` dan `npm run verify` lulus.
