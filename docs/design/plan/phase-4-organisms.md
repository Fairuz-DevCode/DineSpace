# Phase 4 — Components / Organisms

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `04 - Organisms`  
**Standards Source**: [docs/organisms.md](../../organisms.md), [docs/molecules.md](../../molecules.md), & [docs/atoms.md](../../atoms.md)  
**Reference**: `@base-ui/react` (`Dialog.Root` / `Dialog.Popup`, `Tabs`, `Select`)

---

## 1. Navigation & Shell Organisms
- **Global Header / Navbar**: Brand `DineBook`, nav links (`Reserve`, `Menu`, `My Booking`), `Admin`, CTA (`Book a Table` `#fad7b4`), mobile drawer trigger.
- **Collapsible Sidebar Navigation (Admin Dashboard)**: `240px` left sidebar (`Overview`, `Live Floor Map`, `Reservations`, `Waitlist & Shifts`, `Menu & Media`, `Analytics`) + icon-only collapse toggle + staff profile card.
- **Mobile Navigation Drawer / Bottom Tab Bar**: Slide-in drawer for guest links & bottom tab bar for mobile Admin (`Map`, `Bookings`, `Waitlist`, `Stats`).
- **Footer Section**: Restaurant info, hours, quick links, social links, copyright.

## 2. Data Display & Dashboard Organisms
- **Advanced Data Table (Admin Reservations)**: Search + multi-filter (`Area`, `Payment Status`), sortable columns, status badges, quick row actions (`Check-in`, `Cancel`), pagination.
- **KPI Overview Grid**: 4-col desktop / 2-col tablet / 1-col mobile (`Occupancy Rate`, `Today's Bookings`, `Deposit & Pre-order Revenue`, `Waitlist Count`).
- **Analytics Chart Card**: Occupancy & revenue chart with `7d | 30d | 1y` switcher & hover tooltip.
- **Activity Feed / Audit Log Panel**: Live reservation & payment webhook events (`Hold Created`, `Midtrans Paid`, `Table Occupied`).
- **Interactive Canvas / Spatial Board (2D SVG Floor Map)**:
  - Area Filter Tabs (`All`, `Indoor`, `Outdoor`, `VIP`) + Status Legend (`Available`, `Selected`, `Reserved`, `Occupied`).
  - 2D restaurant layout (`walls`, `entrance`, `bar counter`) + `2D Table Node` instances positioned via `pos_x`, `pos_y`.
  - Mobile (`390px`): horizontal scroll/pan container + sticky bottom selected-table bar.

## 3. Forms, Wizards & Checkout Organisms
- **Multi-Step Wizard / Stepper Form (Booking Flow)**: Step 1 (`Date, Slot & Table`) → Step 2 (`Optional Menu Pre-order`) → Step 3 (`Guest Info & Special Requests`).
- **Authentication Card**: Admin/Staff & optional Customer login card (Sanctum).
- **Checkout & Payment Summary Card**: 15-min countdown banner, Deposit (`Rp 50,000`) vs Pre-order breakdown, Midtrans Snap trigger.
- **Settings Section Form**: 2-column restaurant settings (deposit amount, hold duration, S3 media).

## 4. Catalog, Content & Receipt Organisms
- **Filterable Catalog / Item Grid (Menu Pre-order)**: Category filter + dietary tags + responsive menu cards + skeleton & empty states.
- **Digital Receipt / Ticket Card**: Booking code (`DB-2026-8412`), QR code, Area + Table, Date & 2h slot, Payment status (`Paid`), `Reschedule` & `Cancel` actions (H-24h policy).
- **Hero Banner Section**: Warm headline, subtitle, instant availability search widget (`Date`, `Party Size`, `Time Slot`, `Find a Table` `#fad7b4`).
- **Kanban / Status Column Board (Waitlist & Table Turns)**: Columns `Waiting`, `Seated`, `Completed`.

## 5. Overlays, Modals & Drawers
- **Modal Dialog (`Dialog.Root`)**: Midtrans Snap popup, Cancel/Reschedule confirmation, Admin table CRUD.
- **Slide-Over Drawer / Detail Sheet**: Reservation detail sheet (desktop right drawer / mobile bottom sheet) & Menu Pre-order cart drawer.
- **Command Palette (`⌘K`)**: Quick jump across Admin sections & instant booking code lookup.

---

## FigCraft Execution Checklist
1. Assemble organisms strictly from Atom & Molecule instances (`02 - Atoms`, `03 - Molecules`).
2. Enforce `overscroll-behavior: contain` on scrollable drawers/modals and `>= 44px` tap targets on mobile.
3. Run `design.audit` and capture `screenshot`.
