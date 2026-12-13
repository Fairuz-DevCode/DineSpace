# DineBook — Domain Glossary

Daftar istilah resmi (*ubiquitous language*) yang digunakan di seluruh codebase, API, database, dan UI **DineBook**.

---

## Core Domain Terms

| Term | Definition |
| :--- | :--- |
| **Area** | Zona fisik di dalam restoran yang memiliki karakteristik dan kapasitas berbeda: **Indoor**, **Outdoor**, dan **VIP**. |
| **Table** | Meja fisik di dalam sebuah **Area**, memiliki nomor meja, kapasitas kursi, bentuk (`round`, `square`, `rectangle`), koordinat 2D (`pos_x`, `pos_y`), serta status real-time (`available`, `occupied`, `reserved`). |
| **Floor Plan** | Denah lantai 2D interaktif berbasis SVG yang menampilkan tata letak **Area** dan posisi **Table** sesuai koordinat. |
| **Time Slot** | Jendela waktu reservasi dengan interval **30 menit** dan durasi makan default **2 jam**. |
| **Reservation** | Catatan pemesanan meja oleh tamu untuk **Table**, tanggal, dan **Time Slot** tertentu, dilengkapi kode booking unik, *party size*, *dietary notes*, dan *special requests*. |
| **Temporary Hold** | Penguncian sementara sebuah **Table** pada **Time Slot** tertentu selama **15 menit** saat menunggu pembayaran Midtrans selesai; otomatis dilepas (*auto-release*) oleh Laravel Queue/Scheduler jika kedaluwarsa. |
| **Booking Deposit** | Biaya jaminan tetap per reservasi (mis. Rp 50.000) yang dibayarkan saat booking jika tamu tidak memilih **Menu Pre-order**. |
| **Menu Pre-order** | Pilihan item menu makanan/minuman yang dipesan dan dibayar di muka bersamaan dengan **Reservation**; jika dipilih, total pembayaran menggantikan **Booking Deposit**. |
| **Payment** | Transaksi pembayaran melalui **Midtrans Snap** untuk **Booking Deposit** atau **Menu Pre-order**, dengan status: `pending`, `paid`, `expired`, `cancelled`. |
| **E-Receipt / Ticket** | Halaman bukti reservasi digital yang berisi kode booking, detail meja/area, jadwal, dan status pembayaran. |
| **Waitlist** | Daftar tunggu tamu ketika seluruh **Table** pada **Time Slot** yang diinginkan sedang penuh. |
| **Shift** | Jadwal operasional staf/restoran (mis. Lunch Shift, Dinner Shift) yang dikelola di Admin Dashboard. |

---

## Roles & Actors

| Role | Description |
| :--- | :--- |
| **Guest** | Customer yang melakukan **Reservation** tanpa login; mengelola booking (cek status, cancel, reschedule) menggunakan kode booking + email/WhatsApp. |
| **Customer** | Tamu yang login (opsional, via Laravel Sanctum) untuk melihat riwayat **Reservation**. |
| **Admin / Staff** | Pengelola restoran yang mengakses **Admin Dashboard** (via Laravel Sanctum) untuk memantau reservasi, mengubah status meja secara real-time, mengelola shift, waitlist, menu, dan analitik. |
