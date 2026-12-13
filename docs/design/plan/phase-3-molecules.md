# Phase 3 — Molecules

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `03 - Molecules`  
**Standards Source**: [docs/molecules.md](../../molecules.md) & [docs/atoms.md](../../atoms.md)  
**Reference**: `@base-ui/react` (`Tabs.Root` / `Tabs.List` / `Tabs.Tab`, `Select`, `Dialog.Trigger`)

---

## 1. Form & Input Molecules
- **Form Field Group**: `Label` + `Input Field` / `Select` / `Textarea` + `Helper` / `Error` vertikal (Guest Booking Form: Name, Email, Dietary Notes, Special Requests).
- **Search Bar with Submit / Filter**: `Search Input` + filter trigger button (Admin Reservations & Menu catalog).
- **Phone Number Input Group**: Country code selector (`+62`) + WhatsApp number input + format helper.
- **Promo / Voucher Code Input**: Input kode + `Apply` button + status indicator (opsional saat checkout).
- **File / Image Upload Dropzone**: Dashed dropzone + upload icon + format hint + `Choose File` (Admin S3 upload untuk foto menu, ambiance area, dan floor plan).
- **Password Strength Field**: Password input + strength progress bar + character rules (Admin/Customer auth).

## 2. Navigation & Filtering Molecules
- **Top Navigation Bar**:
  - Mobile (`390px`): `DineBook` logo mark + `44×44` hamburger menu trigger.
  - Desktop (`1440px`): Logo, links (`Reserve`, `Menu`, `My Booking`), `Admin`, Primary CTA (`Book a Table` `#fad7b4`).
- **Breadcrumb Trail**: `Home > Reservations > DB-2026-8412`.
- **Pagination Controls**: *"Showing 1–10 of 120"* + page number items + `Prev` / `Next`.
- **Filter Chip Bar**: Horizontal scrollable chips (`Indoor`, `Outdoor`, `VIP`, `Paid`, `Pending`) + `Reset`.
- **Segmented Tab Switcher**: `Tabs.Root` + `Tabs.List` + `Tabs.Tab` untuk Area Filter (`All`, `Indoor`, `Outdoor`, `VIP`) dalam pill bar putih bersih (`Surface/default` + `Borders/default`) dengan active pill `#fad7b4`.

## 3. Cards & Data Display Molecules
- **KPI / Stat Summary Card**: Occupancy rate (`78%`), Daily bookings (`42`), Revenue (`Rp 4.2M`) + trend badge.
- **Media / Product Item Card (Menu Pre-order Card)**: `1:1` thumbnail, dietary badge, dish title, short description, IDR price, and `- / qty / +` stepper.
- **User Profile Chip / Row**: Avatar + Guest/Staff name + email/role + `Status Badge`.
- **Key-Value Summary Row**: Deposit (`Rp 50,000`) / Pre-order subtotal / Area & Table row untuk checkout & e-receipt.
- **Timeline / Activity Item**: Reservation status history (`Hold Created` → `Payment Pending` → `Paid`).
- **Rating Summary Block**: Rating stars + average score + review count.

## 4. Feedback, Alert & Overlay Molecules
- **Alert / Inline Banner**: H-24h free reschedule/cancel policy notice (`info`).
- **Toast Notification**: Floating notification (`Reservation confirmed`, `Table status updated`).
- **Empty State Block**: No tables available for selected slot + `Join Waitlist` CTA.
- **Confirmation Prompt Box**: Cancel reservation confirmation (`Keep Booking` vs `Confirm Cancel`).
- **Countdown Banner**: Clock icon + *"Table held for payment"* + `14:59` countdown pill.
- **Skeleton List Row & Skeleton Card**: Composed from `Skeleton Placeholder` (`Avatar` / `CardBlock` + staggered `TextLine`s) untuk loading state daftar reservasi dan kartu menu.

## 5. Interactive Selection Molecules
- **Selection Option Card**: Payment mode (`Table Deposit Rp 50,000` vs `Pre-order Menu`).
- **Time / Slot Picker Grid**: Responsive grid of 30-min `Time Slot Chip`s (`3-col` mobile, `4–6 col` tablet/desktop) + availability legend.
- **Quantity & Price Line Item**: Pre-ordered dish name + unit price + stepper + subtotal row.

---

## FigCraft Execution Checklist
1. Compose molecules strictly using `instance.create` from `02 - Atoms` with auto-layout (`gap`, `padding`, `sizingH/sizingV`).
2. Convert key molecules into reusable components (`component.create`) for Phase 4–6.
3. Verify spacing, concentric radii (`/better-ui`), `design.audit`, and `screenshot`.
