# DineBook — Product Requirements Document (PRD)

## 1. Product Vision & Scope
**DineBook** is a web-based *Restaurant Booking & Table Reservation System* designed for a **single restaurant** with multiple dining areas (**Indoor**, **Outdoor**, and **VIP**). All customer-facing and admin-facing interfaces use **full English**.

### Out of Scope (v1)
- Multi-restaurant / multi-branch tenancy
- Third-party POS integrations
- Full drag-and-drop floor plan editor

---

## 2. User Roles
- **Guest**: Books a table without creating an account; views status, cancels, or reschedules using booking code + email/WhatsApp.
- **Customer** *(optional login)*: Authenticates via Laravel Sanctum to view personal reservation history.
- **Admin / Staff**: Authenticates via Laravel Sanctum to manage daily reservations, live floor map statuses, shifts, waitlist, menu items, and occupancy/revenue analytics.

---

## 3. Functional Requirements

### 3.1 Interactive 2D Floor Plan & Table Selection
- Interactive SVG 2D floor map displaying restaurant layout (walls, entrance, bar/counter, Indoor, Outdoor, VIP zones) and tables positioned via `pos_x` / `pos_y` coordinates.
- Customers filter by date, time slot, party size, and area, then select a specific available table or area.

### 3.2 Real-Time Time Slot Picker & Double-Booking Prevention
- **Slot granularity**: 30-minute intervals; **default dining duration**: 2 hours.
- **Concurrency control**: Database transactions with pessimistic locking (`lockForUpdate()`) prevent concurrent double-booking of the same table and overlapping time slots.
- **Temporary Hold**: A selected table is held for **15 minutes** while awaiting Midtrans payment; expired unpaid holds are automatically released by Laravel Queue / Scheduler.

### 3.3 Booking Form & Optional Menu Pre-order
- Guest fields: full name, WhatsApp number, email, party size, dietary notes, and special requests (e.g., birthday, anniversary).
- Payment policy:
  - Fixed table deposit (e.g., Rp 50,000) when no menu items are pre-ordered, **or**
  - Full pre-order menu total when menu items are selected (replaces the standalone deposit).
- Free cancellation and rescheduling up to **24 hours before** the reserved time slot.

### 3.4 Payment Integration (Midtrans Sandbox)
- Midtrans Snap integration for deposit and pre-order payments.
- Laravel webhook/notification endpoint verifies Midtrans `signature_key` and automatically updates payment and reservation statuses (`pending`, `paid`, `expired`, `cancelled`).

### 3.5 Customer Self-Service & E-Receipt
- Lookup page using booking code + email/WhatsApp.
- Self-service reschedule or cancel (enforcing the H-24h rule).
- Printable/shareable digital **E-Receipt / Ticket** showing booking code, area, table, schedule, pre-ordered items, and payment status.

### 3.6 Admin & Staff Dashboard
- **Daily Reservations**: Filterable list with booking & payment status.
- **Live Floor Map**: Real-time table status control (`available`, `occupied`, `reserved`) and table/area CRUD, synced via TanStack Query polling (10s interval) + optimistic updates.
- **Shift & Waitlist Management**: Manage dining shifts and walk-in/overflow waitlist entries.
- **Menu & Media Management**: Upload menu photos, area ambiance photos, and floor plan assets to AWS S3 via presigned URLs / upload endpoints.
- **Analytics**: Occupancy rate and deposit/pre-order revenue summaries.

---

## 4. Technical Architecture & Stack
- **Monorepo (Existing Boilerplate)**:
  - `backend/` — Laravel 13 (`^13`, PHP `^8.3`, `kalimeromk/modular-laravel-boilerplate`)
  - `frontend/` — React 19 + Vite 8 + TypeScript 6 + Tailwind CSS v4 (`npm`)
  - `docker/` — `docker-compose.yml` (PHP-FPM `app`, MariaDB 11.4 `db`, Redis 7 `redis`, Mailpit `mailpit`, Nginx 1.27 `nginx`), `docker-setup.sh`, `docker-test.sh`
  - `shared/` — `openapi.json` untuk sinkronisasi kontrak API Frontend ↔ Backend
- **Backend Architecture**:
  - Modular Monolith di `backend/app/Modules/` (`Auth`, `FloorPlan`, `Reservation`, `Menu`, `Payment`, `Analytics`) + `backend/app/DTOs/` (di-generate via `make generate-dto`) + `backend/app/Swagger/`.
  - Auth: **Laravel Sanctum** (`^4.0`).
  - Database: **MariaDB 11.4 / MySQL** (indexed pada tanggal & jam reservasi).
  - Queue & Cache: **Redis 7** (Queue Worker & Scheduler untuk auto-release temporary hold).
  - Object Storage: **AWS S3** via Laravel Flysystem (`league/flysystem-aws-s3-v3`) dengan presigned URL / upload endpoint.
  - Code Quality: PHPUnit, Larastan/PHPStan (`make phpstan`), Laravel Pint (`make pint`), Rector.
- **Frontend Architecture**:
  - Feature-based modules di `frontend/src/features/` (`auth`, `floor-plan`, `booking`, `menu-preorder`, `payment`, `admin-dashboard`), dipadukan dengan struktur boilerplate yang sudah ada: `frontend/src/routes/` (TanStack Router file-based routing), `frontend/src/schemas/` (Zod v4 + `@asteasolutions/zod-to-openapi`), `frontend/src/components/` (`@base-ui/react` / Shadcn UI), dan `frontend/src/lib/`.
  - State & Data: **Zustand** (`^5.1.0`, terpasang) untuk client/booking flow state, **TanStack Query** (`^5`) untuk server state & 10s polling, **Zod** (`^4`) + **React Hook Form** untuk validasi form.
  - Design System: Gunakan `affectui` MCP jika tersedia, atau fallback ke Base UI / Shadcn UI + Tailwind CSS v4.
- **Visual Identity**: Accent color **`#fad7b4`**, font **Satoshi**, full English UI.
- **Deployment Target**: AWS EC2 (multi-stage Dockerfiles + Nginx reverse proxy routing `/api` ke Laravel dan `/` ke React build, lengkap dengan `.env.example` untuk AWS S3 & Midtrans Sandbox).

---

## 5. Verification & E2E Testing
- **Backend**: `make test` (PHPUnit), `make phpstan`, `make pint`.
- **Frontend**: `npm run verify` (ESLint, TypeScript check, Prettier, Vitest, Vite build).
- **E2E Testing**: **Playwright** test suite di `frontend/` + skenario verifikasi **`agent-browser`** yang mencakup:
  1. Interactive 2D floor map selection → slot reservation → Midtrans Snap checkout.
  2. Temporary hold expiry auto-release & double-booking prevention (`lockForUpdate()`).
  3. Guest lookup, e-receipt rendering, and H-24h reschedule/cancel.
  4. Admin login → live floor map status toggle → reservation & analytics verification.
