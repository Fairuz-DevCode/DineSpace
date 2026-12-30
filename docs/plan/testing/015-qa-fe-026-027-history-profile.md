# 015 — [TEST-015] QA Frontend Booking History, Self-Service & Customer Profile (`FE-026`–`FE-027`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-015` (`015-qa-fe-026-027-history-profile`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`026-fe-booking-history-cancel-reschedule.md`](../frontend/026-fe-booking-history-cancel-reschedule.md), [`027-fe-customer-profile-dietary-policy.md`](../frontend/027-fe-customer-profile-dietary-policy.md) |
| **Referensi Plan BE Terkait** | [`016-be-reservation-cancel-refund-reschedule.md`](../backend/016-be-reservation-cancel-refund-reschedule.md), [`020-be-profile-dietary-staff-profile.md`](../backend/020-be-profile-dietary-staff-profile.md), [`021-be-media-presigned-s3-upload.md`](../backend/021-be-media-presigned-s3-upload.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`DG-1`, `DG-2`, `M14–M18f`, `S6`) |
| **Target Result** | `docs/result/testing/015-qa-fe-026-027-history-profile.md` |

---

## Tujuan & Referensi

Memverifikasi fitur pasca-booking dan profil pelanggan pada [`FE-026`](../frontend/026-fe-booking-history-cancel-reschedule.md) serta [`FE-027`](../frontend/027-fe-customer-profile-dietary-policy.md): Booking History (`M14–M14e`, `S6`), Cancel/Refund Preview (`M15b`, `M16`), Reschedule H-24 max 1x (`M17`), serta Customer Profile (`M18–M18f`) termasuk Dark Mode toggle, Avatar Upload, Vouchers, Dietary Preferences, Help, dan Policy (`DG-2`).

## Prasyarat / Environment

- Implementasi `FE-026`–`FE-027` selesai.
- Gate `cd frontend && npm run verify` siap dijalankan.

## Skenario Uji

### 1. Happy Path
- **Booking History (`FE-026`)**: Daftar reservasi mengelompokkan status kanonik (`pending_payment`, `upcoming`, `seated`, `completed`, `no_show`, `cancelled`, `expired`) dengan filter tab dan skeleton `S6`.
- **Cancel & Refund Preview**: Membuka alur pembatalan menampilkan preview kalkulasi refund (`0%` fee untuk `≥ 24 jam`, `50%` fee untuk `< 24 jam`) sebelum konfirmasi final.
- **Reschedule**: Reservasi `upcoming` pada `≥ 24 jam` dengan `reschedule_count === 0` dapat memilih tanggal/slot/meja baru via 2D Floor Map dan memperbarui jadwal.
- **Customer Profile (`FE-027`)**: Edit profil partial (`PATCH /api/v1/profile`), unggah avatar (`POST /api/v1/media/presign`), simpan preferensi `DietaryTagEnum`, toggle tema Light/Warm Espresso Dark (`dinebook-theme`), serta melihat halaman Vouchers, Help, dan Policy (`M18f`).

### 2. Edge & Error Path
- Tombol Reschedule dinonaktifkan/menampilkan alasan jelas jika `reschedule_count >= 1` (`1/1`) atau jadwal `< 24 jam`.
- Copy pada halaman Policy (`M18f`) **wajib selaras 100% dengan `DG-2`** (hold **15 menit**, batal gratis **≥ 24 jam** / `< 24 jam` fee 50%, reschedule H-24 max 1x — tidak ada sisa copy lama 10 menit / 2 jam / 1 jam).
- Upload avatar gagal/format tidak didukung menampilkan pesan error tanpa merusak avatar lama.

### 3. Security & A11y
- Aksi Cancel/Reschedule dari Guest Lookup menyertakan `X-Guest-Access-Token` dan memicu konfirmasi modal yang aksesibel dengan keyboard.
- Toggle Dark Mode memperbarui tema tanpa FOWT dan menjaga kontras WCAG 2.2 AA.

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] Booking History, Cancel/Refund Preview, dan Reschedule (`M14–M17`, `S6`) mematuhi aturan `DG-2` dan batas `1/1`.
- [ ] Customer Profile, Dark Mode, Avatar Upload, Dietary Preferences, dan Policy (`M18–M18f`) terverifikasi tanpa inkonsistensi copy `DG-2`.
- [ ] `cd frontend && npm run verify` lulus 100%.
