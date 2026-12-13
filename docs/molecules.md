# Universal Molecule Design Standards (`docs/molecules.md`)

Standar komponen **Molecules** (kombinasi dari [docs/atoms.md](./atoms.md)) yang bersifat *reusable* dan *project-agnostic* untuk acuan desain (FigCraft/Figma) maupun implementasi UI (`@base-ui/react` + Tailwind CSS).

---

## 1. Form & Input Molecules
- **Form Field Group** — Menyatukan `label`, input utama (`Text Input`, `Select`, atau `Textarea`), `helperText`, dan pesan `error` validasi dalam susunan vertikal seragam.
- **Search Bar with Submit / Filter** — Menggabungkan `Search Input` dengan tombol aksi cari serta tombol pemicu filter di sisinya.
- **Phone Number Input Group** — Memadukan dropdown kode negara (`+62`) dengan input nomor telepon, validasi format angka, dan helper text.
- **Promo / Voucher Code Input** — Menyatukan input kode promo dengan tombol `Apply` di ujung kanan serta indikator status berhasil/gagal.
- **File / Image Upload Dropzone** — Bingkai area unggah putus-putus, ikon unggah, instruksi format file, dan tombol pilih file.
- **Password Strength Field** — `Password Input` + `Progress Bar` tingkat keamanan kata sandi + daftar singkat syarat karakter.

## 2. Navigation & Filtering Molecules
- **Top Navigation Bar** — Logo merek di kiri, tautan navigasi utama di tengah, CTA / menu profil di kanan, dengan adaptasi menu hamburger di mobile.
- **Breadcrumb Trail** — Merangkai `Breadcrumb Item` & `Separator` secara horizontal untuk jejak lokasi halaman.
- **Pagination Controls** — Info jumlah data (*"Showing 1–10 of 120"*) + deretan `Pagination Item` (`prev`, nomor, `next`).
- **Filter Chip Bar** — Sekumpulan `Filter Chip` horizontal (scrollable di mobile) + tombol `Reset` untuk menghapus semua filter aktif.
- **Segmented Tab Switcher** — Mengelompokkan `Tab Trigger` ke dalam satu wadah latar belakang terpadu untuk berpindah kategori atau rentang waktu.

## 3. Cards & Data Display Molecules
- **KPI / Stat Summary Card** — Judul metrik, angka statistik besar (`Stat Number`), ikon pendukung, dan lencana tren naik/turun.
- **Media / Product Item Card** — `Aspect Ratio Frame`, lencana kategori/status, judul item, deskripsi singkat, `Currency/Price`, serta tombol aksi atau `Stepper`.
- **User Profile Chip / Row** — `Avatar`, nama lengkap, teks sekunder (email/peran), dan opsional `Status Badge` di sisi kanan.
- **Key-Value Summary Row** — Label di sisi kiri dan nilai di sisi kanan dipisahkan ruang kosong atau garis tipis (rincian tagihan, ringkasan pesanan, detail tiket).
- **Timeline / Activity Item** — Titik indikator/ikon status, garis penghubung vertikal, judul aktivitas, timestamp, dan keterangan tambahan.
- **Rating Summary Block** — Deretan `Rating Star`, angka rata-rata skor, dan jumlah total ulasan dalam satu baris ringkas.

## 4. Feedback, Alert & Overlay Molecules
- **Alert / Inline Banner** — Ikon semantik (`info | warning | success | danger`), judul singkat, pesan penjelasan, serta tombol tutup atau tautan aksi.
- **Toast Notification** — Kartu notifikasi melayang ringkas dengan ikon status, pesan singkat, dan tombol tutup.
- **Empty State Block** — Ilustrasi/ikon besar, judul kondisi kosong, deskripsi panduan, dan tombol CTA utama.
- **Confirmation Prompt Box** — Ikon peringatan, pertanyaan konfirmasi, keterangan dampak aksi, dan sepasang tombol `Cancel` & `Confirm`.
- **Countdown Banner** — Ikon jam, teks info batas waktu, dan `countdown timer pill` untuk sisa waktu transaksi/reservasi.

## 5. Interactive Selection Molecules
- **Selection Option Card (Radio / Checkbox Card)** — Kartu interaktif dengan ikon, judul opsi, deskripsi singkat, dan indikator terpilih di sudut kartu.
- **Time / Slot Picker Grid** — Sekumpulan `Time Slot Chip` dalam grid responsif, lengkap dengan status ketersediaan dan catatan informasi di bawahnya.
- **Quantity & Price Line Item** — Nama item, harga satuan, `Stepper`, dan subtotal harga dalam satu baris ringkas.
