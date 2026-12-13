# Universal Organism Design Standards (`docs/organisms.md`)

Standar komponen **Organisms** (kombinasi dari [docs/molecules.md](./molecules.md) & [docs/atoms.md](./atoms.md)) yang bersifat *reusable* dan *project-agnostic* untuk acuan desain (FigCraft/Figma) maupun implementasi UI (`@base-ui/react` + Tailwind CSS).

---

## 1. Navigation & Shell Organisms
- **Global Header / Navbar** — Logo merek, tautan menu utama, pencarian singkat/theme toggle, menu profil, serta CTA utama; beradaptasi menjadi header ringkas + mobile drawer di layar kecil.
- **Collapsible Sidebar Navigation** — Panel vertikal kiri dashboard/admin berisi identitas app, menu bertingkat berikon, lencana notifikasi, tombol ciutkan (*icon-only mode*), dan kartu profil di bawah.
- **Mobile Navigation Drawer / Bottom Tab Bar** — Laci menu geser samping untuk tautan lengkap atau bilah tab tetap di bawah layar (4–5 menu utama).
- **Footer Section** — Ringkasan merek, tautan navigasi per kategori, media sosial, newsletter form, dan hak cipta.

## 2. Data Display & Dashboard Organisms
- **Advanced Data Table** — Bilah kontrol atas (search, multi-filter, export), sortable column headers, checkbox seleksi massal, status badges, menu aksi cepat per baris, dan paginasi di bawah.
- **KPI Overview Grid** — Deretan `KPI / Stat Summary Card` dalam grid responsif untuk metrik kunci di bagian atas dashboard.
- **Analytics Chart Card** — Grafik (bar, line, area, donut) + judul metrik, pengalih rentang waktu (`7d`, `30d`, `1y`), legenda, dan tooltip rincian angka.
- **Activity Feed / Audit Log Panel** — Kronologi peristiwa dari waktu terbaru dengan avatar pelaku, deskripsi aksi, lencana perubahan status, dan filter jenis aktivitas.
- **Interactive Canvas / Spatial Board** — Area kerja 2D pan/zoom (denah meja, kanban spasial, peta), legenda warna di atas, dan panel detail saat elemen dipilih.

## 3. Forms, Wizards & Checkout Organisms
- **Multi-Step Wizard / Stepper Form** — Indikator langkah di atas, formulir aktif di tengah, dan bilah navigasi bawah (`Back`, `Continue`, ringkasan sementara).
- **Authentication Card (Login / Register / Reset Password)** — Judul sambutan, OAuth buttons, divider, email & password fields, remember session, primary submit, dan tautan pindah halaman auth.
- **Checkout & Payment Summary Card** — Rincian item, promo code input, subtotal + pajak/deposit, countdown batas waktu bayar, pilihan metode pembayaran, dan tombol konfirmasi bayar.
- **Settings Section Form** — Tata letak 2 kolom: judul & deskripsi di kiri, kumpulan input & tombol simpan di kanan.

## 4. Catalog, Content & Receipt Organisms
- **Filterable Catalog / Item Grid** — Bilah filter/pencarian di atas + grid kartu responsif, lengkap dengan `Skeleton` loading state dan `Empty State Block`.
- **Digital Receipt / Ticket / Invoice Card** — Kode referensi unik, QR/barcode, ringkasan jadwal & pemesan, status pembayaran, rincian biaya, serta tombol unduh/ubah jadwal/pembatalan.
- **Hero Banner Section** — Judul besar, subjudul, primary & secondary CTA, serta visual pendukung atau widget pencarian cepat.
- **Kanban / Status Column Board** — Kolom status (`Waiting`, `In Progress`, `Done`) berisi kartu tugas/antrean untuk pantau & pindahkan progres.

## 5. Overlays, Modals & Drawers
- **Modal Dialog** — Jendela melayang terpusat dengan backdrop meredup, header, area konten, dan tombol aksi di footer.
- **Slide-Over Drawer / Detail Sheet** — Panel meluncur dari kanan (desktop) atau bawah (mobile) untuk detail baris data, form, atau keranjang tanpa meninggalkan halaman.
- **Command Palette (`⌘K`)** — Jendela pencarian cepat berbasis keyboard untuk melompat antar-halaman, cari data, atau jalankan perintah.
