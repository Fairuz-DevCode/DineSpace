# 016 — [TEST-016] QA Frontend Admin Portal Full Suite (`FE-028`–`FE-033`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-016` (`016-qa-fe-028-033-admin-portal`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`028-fe-admin-staff-login-profile.md`](../frontend/028-fe-admin-staff-login-profile.md), [`029-fe-admin-dashboard-analytics.md`](../frontend/029-fe-admin-dashboard-analytics.md), [`030-fe-admin-bookings-optimistic-status.md`](../frontend/030-fe-admin-bookings-optimistic-status.md), [`031-fe-admin-walk-in-wizard.md`](../frontend/031-fe-admin-walk-in-wizard.md), [`032-fe-admin-qr-checkin-scanner.md`](../frontend/032-fe-admin-qr-checkin-scanner.md), [`033-fe-admin-menu-stock-vouchers-manager.md`](../frontend/033-fe-admin-menu-stock-vouchers-manager.md) |
| **Referensi Plan BE Terkait** | [`009-be-admin-menu-stock-manager.md`](../backend/009-be-admin-menu-stock-manager.md), [`011-be-admin-voucher-manager.md`](../backend/011-be-admin-voucher-manager.md), [`017-be-admin-bookings-status-qr-checkin.md`](../backend/017-be-admin-bookings-status-qr-checkin.md), [`022-be-admin-dashboard-analytics.md`](../backend/022-be-admin-dashboard-analytics.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`DG-1`, `DG-4`, `DG-5`, `A0–A18`, `AE1–AE5`, `AS1–AS8`) |
| **Target Result** | `docs/result/testing/016-qa-fe-028-033-admin-portal.md` |

---

## Tujuan & Referensi

Memverifikasi seluruh fitur Admin/Staff Portal pada [`FE-028`](../frontend/028-fe-admin-staff-login-profile.md) s.d. [`FE-033`](../frontend/033-fe-admin-menu-stock-vouchers-manager.md): Staff Login, Session Expiry (`AE5`) & Staff Profile (`A0`, `A16–A16b`), Dashboard Analytics (`A1`, `AS1`), Bookings Management & Optimistic Status Transitions (`A2–A4`, `AE2`, `AS2–AS3`), Walk-In Reservation Wizard (`A5–A11`, `AE3`, `AS4–AS6`), QR Ticket Check-In Scanner & Manual Lookup (`A12`, `AE1`), serta Menu/Stock Manager (`A13–A15`) & Voucher Control (`A17–A18`).

## Prasyarat / Environment

- Implementasi `FE-028`–`FE-033` selesai.
- Gate `cd frontend && npm run verify` siap dijalankan.

## Skenario Uji

### 1. Happy Path
- **Staff Login & Profile (`FE-028`)**: Login staf berhasil masuk ke `/admin`; profil staf menampilkan `staff_code`, `assigned_branch_id`, dan `current_shift` secara read-only (`DG-4`).
- **Dashboard Analytics (`FE-029`)**: Filter `branch_id`, `month`, dan `week_of_month` (`1..5`) memperbarui KPI, grafik revenue harian, dan top pre-ordered items dengan skeleton `AS1`.
- **Bookings & Optimistic Status (`FE-030`)**: Daftar & detail booking mendukung transisi status optimistik (`upcoming` → `seated` → `completed` / `no_show`) dengan rollback otomatis bila mutasi API gagal.
- **Walk-in Wizard (`FE-031`)**: Wizard multi-langkah (`walk-in.store`) memilih meja di 2D Floor Map, opsi pre-order/deposit, dan menyelesaikan pembuatan reservasi walk-in.
- **QR Check-in Scanner (`FE-032`)**: Scanner QR (`@yudiel/react-qr-scanner`) dan fallback input manual `booking_code` memanggil `POST /api/v1/admin/check-in` dan menandai tamu `seated`.
- **Menu/Stock & Voucher Manager (`FE-033`)**: CRUD Menu dengan kategori **`Snack`** (`DG-5`), instant stock toggle per `branch_id`, serta CRUD Voucher & toggle aktif (`{ is_active: boolean }`).

### 2. Edge & Error Path
- **Session Expiry (`AE5`)**: Respons `401 UNAUTHORIZED` pada Admin Portal menampilkan banner/modal `AE5` dan mengarahkan staf kembali ke `/admin/login`.
- **QR Check-in Invalid (`AE1`)**: Kode QR tidak valid/belum lunas menampilkan state error `AE1` tanpa mengubah status reservasi.
- **Empty/Error States**: `AE2` (Bookings empty/error), `AE3` (Walk-in no table), serta seluruh skeleton `AS1–AS8` tampil sesuai spesifikasi.
- Fitur Post-v1 (`Waitlist`, `Shift CRUD`, `Table Coordinate CRUD`) tidak tampil pada UI v1 (`DG-4`).

### 3. Security, Portal Isolation & A11y
- User ber-role `customer` yang mencoba login di `/admin/login` ditolak masuk ke Admin Portal.
- Seluruh tabel, modal konfirmasi status, dan form editor di Admin dapat dioperasikan dengan keyboard.

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] Seluruh halaman Admin Portal `A0–A18` (`FE-028`–`FE-033`) lulus uji fungsional, skeleton `AS1–AS8`, dan error state `AE1–AE5`.
- [ ] Optimistic status transition (`FE-030`) terverifikasi melakukan rollback bersih saat API gagal.
- [ ] Label kategori **`Snack`** (`DG-5`), filter `branch_id` (`DG-1`), dan pembatasan cakupan v1 (`DG-4`) terpenuhi 100%.
- [ ] `cd frontend && npm run verify` lulus 100%.
