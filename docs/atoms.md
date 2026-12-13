# Universal Atom Design Standards (`docs/atoms.md`)

Standar komponen **Atoms** yang bersifat *reusable* dan *project-agnostic* untuk digunakan sebagai acuan desain (FigCraft/Figma) maupun implementasi UI (`@base-ui/react` + Tailwind CSS) di setiap proyek.

---

## 1. Action & Trigger Atoms

- **Button**
  - **Variants**: `primary`, `secondary`, `outline`, `ghost`, `soft`, `destructive`, `link`
  - **States**: `default`, `hover`, `active`, `focus`, `disabled`, `loading`
  - **Sizes**: `xs` (`28px`), `sm` (`36px`), `md` (`40px`), `lg` (`48px`)
  - **Slots**: Label teks + ikon opsional di sisi kiri (`leadingIcon`) maupun kanan (`trailingIcon`)
- **Icon Button**
  - Tombol ringkas tanpa teks dengan ikon tunggal (tutup modal, edit baris, dll.)
  - **Variants**: `primary`, `secondary`, `outline`, `ghost`, `destructive`
  - **Shapes**: `rounded-square`, `circle` (`rounded-full`)
  - **States & A11y**: State interaksi standar + wajib `aria-label`
- **Link / Anchor**
  - **Colors**: `primary`, `neutral`, `muted`
  - **Underline**: `always`, `hover`, `never`
  - **External**: Dukungan ikon panah eksternal opsional
- **Copy Button / Trigger**
  - **States**: `idle` (siap diklik) → `copied` (umpan balik visual berhasil disalin)

---

## 2. Form Inputs & Controls

- **Text Input**
  - **States**: `default`, `hover`, `focus`, `error`, `success`, `disabled`, `read-only`
  - **Sizes**: `sm`, `md`, `lg`
  - **Slots**: `label`, `placeholder`, `helperText`, `prefix`, `suffix`, `leadingIcon`, tombol hapus cepat (`clearable`)
- **Password Input**
  - Struktur sama dengan Text Input + tombol toggle show/hide karakter + state `focus`, `error`, `disabled`
- **Search Input**
  - Ikon kaca pembesar + adaptasi state (`empty`, `typing`, `filled`, `disabled`) + petunjuk pintasan keyboard opsional (`⌘K`)
- **Number / Stepper Input**
  - Tombol `-` / `+` dalam tata letak `horizontal` sejajar atau `stacked` di sisi kanan, mendukung `min`, `max`, dan `unit` opsional
- **Textarea**
  - Multi-baris dengan pengaturan `resize-y` atau `resize-none`, state validasi standar, dan penghitung karakter (`charCount`) di sudut bawah
- **Select / Dropdown Trigger**
  - **States**: `placeholder` (kosong), `open`, `filled`, `error`, `disabled` dalam 3 ukuran standar (`sm`, `md`, `lg`)
- **OTP / Pin Input Cell**
  - Kotak karakter tunggal dengan state `empty`, `focused`, `filled`, `error`
- **Checkbox**
  - **States**: `unchecked`, `checked`, `indeterminate` + label utama & deskripsi tambahan
- **Radio Button**
  - **States**: `unselected`, `selected` + label & deskripsi opsional
- **Switch / Toggle**
  - Sakelar biner on/off dalam ukuran `sm` dan `md`
- **Slider / Range Track**
  - Pemilihan nilai tunggal atau rentang `min–max` dengan label nilai awal, akhir, dan posisi saat ini
- **Color Swatch / Picker Trigger**
  - Bentuk `circle` atau `rounded-square` dengan indikator terpilih dan informasi kode hex

---

## 3. Selection Pills, Chips & Navigation Atoms

- **Filter Chip / Tag**
  - **States**: `active`, `inactive`, dengan opsi tombol hapus (`×`) dan penghitung jumlah item (`count`)
- **Tab Trigger**
  - **Variants**: `underline`, `pill`, `segmented`
  - **States & Slots**: `active`, `hover`, `disabled`, `icon`, `badgeCount`
- **Pagination Item**
  - Tombol nomor halaman (`active` & `default`), `prev`, `next`, dan `ellipsis` (`...`)
- **Breadcrumb Item & Separator**
  - Tautan halaman induk, teks halaman aktif (non-clickable), dan ikon/karakter pemisah (`/`, `>`)

---

## 4. Status, Badges & Data Display Atoms

- **Status Badge**
  - **Colors**: `neutral`, `primary`, `success`, `warning`, `danger`, `info`
  - **Styles**: `solid`, `soft`, `outline` + opsi titik indikator di sisi kiri teks
- **Notification Counter / Dot**
  - Titik indikator kecil (`dot`) atau lencana angka ringkas (`9+`, `99+`)
- **Avatar**
  - Foto profil, inisial nama, atau ikon bawaan; bentuk `circle` & `rounded-square`; ukuran `xs`–`xl`; titik status kehadiran (`online`, `offline`, `busy`)
- **Key-Value / Stat Number**
  - Label judul + angka metrik utama + indikator tren kenaikan/penurunan persentase
- **Currency / Price Atom**
  - Simbol mata uang + nominal dengan gaya `normal`, `discount`, dan `strikethrough` (harga coret)
- **Rating Star / Score**
  - Bintang `empty`, `half`, `full` + angka skor penilaian
- **Kbd (Keyboard Shortcut Badge)**
  - Lencana bergaya tombol keyboard (`Ctrl + K`, `Esc`, `⌘K`)
- **Divider / Separator**
  - Orientasi `horizontal` & `vertical`, gaya `solid`, `dashed`, `dotted`, + opsi teks di tengah garis

---

## 5. Feedback, Loading & Overlay Atoms

- **Spinner** — Animasi putar pemuatan dalam berbagai ukuran dan warna tema
- **Progress Bar** — Bilah kemajuan terukur (`0–100%`) maupun `indeterminate` dengan pilihan warna semantik
- **Skeleton Placeholder** — Kerangka beranimasi untuk teks, judul, avatar lingkaran, thumbnail, tombol, dan blok konten
- **Tooltip** — Balon informasi ringkas dengan posisi `top`, `bottom`, `left`, `right` dalam tema `dark` & `light`
- **Toast / Inline Alert Primitives** — Ikon indikator semantik (`info`, `success`, `warning`, `danger`) dan tombol tutup

---

## 6. Media & Layout Primitives

- **Icon Wrapper** — Pembungkus ikon dengan ukuran seragam (`12px`–`32px`) dan pewarnaan sesuai token desain
- **Image / Aspect Ratio Frame** — Rasio konsisten (`1:1`, `4:3`, `16:9`, `21:9`), sudut lengkung, dan fallback saat gagal dimuat
- **Logo Mark / Wordmark** — Variasi `icon-only`, `horizontal`, `stacked` untuk latar terang, gelap, dan monokrom
