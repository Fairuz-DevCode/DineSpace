# 012 — [TEST-012] QA Frontend Customer Auth, Discovery, Menu & Cart (`FE-018`–`FE-020`, `FE-025`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-012` (`012-qa-fe-018-020-025-client-auth-discovery-menu-cart`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`018-fe-client-splash-discovery-landing.md`](../frontend/018-fe-client-splash-discovery-landing.md), [`019-fe-client-menu-catalog-detail.md`](../frontend/019-fe-client-menu-catalog-detail.md), [`020-fe-client-cart-vouchers-notes.md`](../frontend/020-fe-client-cart-vouchers-notes.md), [`025-fe-customer-auth-flows.md`](../frontend/025-fe-customer-auth-flows.md) |
| **Referensi Plan BE Terkait** | [`006-be-auth-otp-email-first-whatsapp-plugin.md`](../backend/006-be-auth-otp-email-first-whatsapp-plugin.md), [`007-be-branch-module-multi-branch.md`](../backend/007-be-branch-module-multi-branch.md), [`008-be-menu-domain-client-catalog.md`](../backend/008-be-menu-domain-client-catalog.md), [`010-be-voucher-domain-client-validation.md`](../backend/010-be-voucher-domain-client-validation.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (`DG-1`, `DG-3`, `DG-5`) |
| **Target Result** | `docs/result/testing/012-qa-fe-018-020-025-client-auth-discovery-menu-cart.md` |

---

## Tujuan & Referensi

Memverifikasi alur utama Client Portal sebelum pemilihan meja pada [`FE-018`](../frontend/018-fe-client-splash-discovery-landing.md), [`FE-019`](../frontend/019-fe-client-menu-catalog-detail.md), [`FE-020`](../frontend/020-fe-client-cart-vouchers-notes.md), dan [`FE-025`](../frontend/025-fe-customer-auth-flows.md): Customer Auth (`M7–M9` dengan `identifier` Email/WA + OTP 6-digit), Splash & Discovery Landing (`M0–M1f`), Menu Catalog & Dish Detail (`M2–M3f` dengan kategori `Snack` & status `Sold Out` per cabang), serta Pre-Order Cart, Voucher Picker & Kitchen/Dietary Notes (`M4–M4c`).

## Prasyarat / Environment

- Implementasi `FE-018`, `FE-019`, `FE-020`, dan `FE-025` selesai dengan mode `VITE_USE_MOCK=true` (atau live API bila BE siap).
- Gate `cd frontend && npm run verify` siap dijalankan.

## Skenario Uji

### 1. Happy Path
- **Customer Auth (`FE-025`)**: Login dengan email/WhatsApp `identifier`, Register (tanpa kewajiban `password_confirmation`), serta alur Reset Password via 6-digit OTP (`send` → `verify` → `new-password`) berjalan mulus dan menampilkan countdown resend.
- **Discovery (`FE-018`)**: Splash/Landing menampilkan pemilihan 3 cabang (`Senopati`, `Kemang`, `PIK 2`, default `Senopati`), highlight menu signature, dan CTA menuju Menu/Floor Map.
- **Menu Catalog & Detail (`FE-019`)**: Filter pencarian, 5 kategori (`Wagyu`, `Seafood`, `Dessert`, `Drinks`, `Snack`), dan detail dish menampilkan harga, alergen, serta status ketersediaan per cabang.
- **Cart, Vouchers & Notes (`FE-020`)**: Tambah/ubah/hapus item di keranjang, pilih & validasi voucher per cabang (`branch_id`), simpan catatan dapur/dietary (`DietaryTagEnum`), dan hitung ringkasan harga secara akurat.

### 2. Edge & Error Path
- Item `Sold Out` (`is_available: false`) pada cabang terpilih tidak dapat ditambahkan ke keranjang dan menampilkan badge status jelas.
- Empty state pencarian menu (`E4`) dan keranjang kosong (`E5`) merender dengan CTA pemulihan.
- Voucher tidak valid/tidak memenuhi `min_spend` menampilkan pesan error inline tanpa menghapus item keranjang.
- Skeleton loading (`S1`, `S2`, `S3`, `S4`, `S5`) tampil saat data dimuat.

### 3. Security & A11y
- Input OTP 6-digit mendukung paste, navigasi keyboard (Arrow/Backspace), dan `inputMode="numeric"`.
- Validasi form Zod (`react-hook-form`) menampilkan `aria-invalid` dan pesan error yang terasosiasi dengan input.

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] Alur Customer Auth (`M7–M9`, `DG-3`) termasuk OTP 6-digit dan login `identifier` terverifikasi.
- [ ] Pemilih cabang (`DG-1`), kategori `Snack` (`DG-5`), dan status `Sold Out` per cabang terverifikasi di Discovery & Menu.
- [ ] Cart, Voucher Picker, dan Kitchen/Dietary Notes (`M4–M4c`, `E4–E5`, `S1–S5`) lulus uji fungsional & edge case.
- [ ] `cd frontend && npm run verify` lulus 100%.
