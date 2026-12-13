# DineBook — Project Prompt & Specification

Buatkan web app bernama **DineBook** — sistem reservasi restoran & manajemen meja (*Restaurant Booking & Table Reservation System*) untuk **1 restoran** dengan beberapa area (Indoor, Outdoor, VIP), menggunakan **bahasa Inggris penuh (full English)** di seluruh UI website.

---

## 1. Fitur Utama & Aturan Bisnis

1. **Interactive Table Selection & Floor Map**
   - Denah 2D interaktif berbasis koordinat (SVG) yang di-seed otomatis (dinding, pintu masuk, bar/counter, area Indoor, Outdoor, VIP, dan posisi meja).
   - Customer dapat memilih meja spesifik atau area sesuai kapasitas (*party size*).

2. **Real-time Reservation & Time Slot Picker**
   - Interval slot **30 menit** dengan durasi makan default **2 jam** (serta manajemen kapasitas per jam).
   - Pencegahan *double-booking* menggunakan database transaction + pessimistic locking (`lockForUpdate()`).
   - **Temporary hold 15 menit** saat menunggu pembayaran Midtrans; otomatis dilepas (*auto-release*) oleh Laravel Queue/Scheduler jika melewati batas waktu.

3. **Booking Form, Optional Menu Pre-order & Guest Information**
   - Input: nama, nomor WhatsApp/email, *party size*, *dietary notes*, *special requests* (mis. ulang tahun/anniversary), serta opsi pre-order menu.
   - Skema pembayaran: **deposit meja tetap** (mis. Rp 50.000) **ATAU** total harga pre-order menu jika memilih pre-order, dengan kebijakan gratis cancel/reschedule maksimal **H-24 jam**.

4. **Payment Gateway Integration (Midtrans Sandbox)**
   - Integrasi **Midtrans Snap** untuk pembayaran deposit / pre-order menu.
   - Webhook/notification handler di Laravel untuk verifikasi *signature key* dan update status pembayaran & reservasi otomatis (`pending`, `paid`, `expired`, `cancelled`).

5. **Customer Booking Management (Hybrid Auth)**
   - **Guest booking** (tanpa wajib login) dengan verifikasi kode booking + email/WhatsApp untuk cek status reservasi & pembayaran, cancel/reschedule mandiri, serta halaman **tiket/e-receipt** reservasi.
   - Tersedia juga opsi **login customer** (via Laravel Sanctum) untuk melihat riwayat reservasi.

6. **Restaurant Admin & Staff Dashboard**
   - Pantau daftar reservasi harian, status pembayaran deposit/pre-order, *shift management*, *waitlist*, serta analitik okupansi & revenue.
   - **Live Floor Map**: pantau & ubah status meja secara real-time (`available`, `occupied`, `reserved`) serta CRUD meja/area (menggunakan **TanStack Query polling** tiap 10 detik + optimistic update).
   - Tidak perlu integrasi POS pihak ketiga di fase awal.

---

## 2. Struktur Repository & Arsitektur

- **Monorepo**:
  - `backend/` — Laravel 12 (latest stable, PHP 8.3+) API
  - `frontend/` — React SPA (Vite + TypeScript)
  - `docker/` — Konfigurasi infrastruktur Docker

- **Backend Architecture (Modular Monolith — Existing Boilerplate `kalimeromk/modular-laravel-boilerplate`)**:
  - Laravel 13 (`^13`, PHP `^8.3`) dengan domain modules di `app/Modules/`: `Auth`, `FloorPlan`, `Reservation`, `Menu`, `Payment`, `Analytics`.
  - Setiap module memiliki: `Controllers`, `Services`, `Actions`, `Models`, `Requests`, `Resources`, `Routes`, `Events`.
  - `app/Shared/` kernel untuk base responses, exceptions, dan utilities.
  - Auth: **Laravel Sanctum** (Admin/Staff & optional Customer).
  - Database: **MariaDB 11.4 / MySQL** (migration, seeder dummy meja/area/menu/slot, indexing pada tanggal & jam reservasi).
  - Queue & Cache: **Redis** + Laravel Queue Worker & Scheduler.
  - Object Storage: **AWS S3** via Laravel Flysystem (`league/flysystem-aws-s3-v3`) lengkap dengan presigned URL / endpoint upload untuk foto menu, suasana area, dan denah floor plan.
  - Contract sync: manfaatkan `make generate-dto` (`shared/openapi.json` → PHP DTOs) dan `l5-swagger` / PHPStan / Pint / Rector yang sudah ada di boilerplate.

- **Frontend Architecture (Feature-Based)**:
  - `src/features/`: `auth`, `floor-plan`, `booking`, `menu-preorder`, `payment`, `admin-dashboard` (masing-masing berisi `components/`, `hooks/`, `stores/`, `services/`, `types/`, `schemas/`).
  - `src/shared/` untuk UI components, utils, dan API client.
  - Tech stack: **React 19 + Vite + TypeScript + Tailwind CSS v4 + Shadcn UI / Base UI + TanStack Router + TanStack Query + Zustand** (client/booking flow state) + **React Hook Form + Zod**.
  - Package manager: **`npm`** untuk frontend (sesuai `package-lock.json` & `Makefile` boilerplate), **`composer`** untuk backend.

- **Design System & Visual**:
  - Gunakan **affectui** via MCP jika tersedia; jika tidak tersedia, adaptasikan ke **Shadcn UI + Tailwind CSS**.
  - Accent color: **`#fad7b4`** (warm soft peach/amber).
  - Font: **Satoshi**.

---

## 3. Deployment, Repo & Testing

- **GitHub Repository**: Buatkan repository private bernama **`dinebook-app`** (gunakan GitHub MCP atau fallback ke `gh` CLI).
- **Docker & AWS EC2**:
  - Multi-stage `Dockerfile` untuk `frontend/` dan `backend/`.
  - `docker-compose.yml` untuk Laravel PHP-FPM, Nginx reverse proxy (routing `/api` ke Laravel dan `/` ke React build), MySQL, dan Redis/Queue worker.
  - Sertakan panduan environment variables (`.env.example`) termasuk AWS S3 credentials, `MIDTRANS_SERVER_KEY`, dan `MIDTRANS_CLIENT_KEY`.
- **Referensi & Best Practice**: Gunakan **Context7** untuk referensi best practice Laravel 12 & React.
- **E2E Testing**:
  - Siapkan **Playwright** test suite di `frontend/` untuk flow utama (booking → Midtrans → customer lookup/reschedule → admin dashboard).
  - Siapkan juga skenario verifikasi E2E yang kompatibel dengan skill **`agent-browser`**.
