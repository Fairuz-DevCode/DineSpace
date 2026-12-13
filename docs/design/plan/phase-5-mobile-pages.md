# Phase 5 — Pages: Mobile First (`390px`)

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `05 - Mobile (390px)`  
**Viewport**: `390 x 844` (iPhone 14/15 base width)  
**UI Language**: Full English UI

---

## 1. Public & Customer Booking Flow (M1 – M5)
- **M1 — Landing & Instant Search**: Compact navbar (DineBook logo, check reservation icon, hamburger menu), warm hero with quick search widget (date, party size, arrival time slot) + primary CTA `Find a Table` (`#fad7b4`), horizontal area highlight cards (`Indoor`, `Outdoor`, `VIP`), featured menu preview, and operating hours / reservation policy.
- **M2 — Interactive Floor Map & Time Slot Selection**: Area filter tabs (`All Areas`, `Indoor`, `Outdoor`, `VIP`), 30-min interval time slots with 15-min hold notice, pan/zoom 2D interactive floor map with status legend (`Available`, `Selected`, `Reserved`, `Occupied`), and sticky bottom bar showing selected table, seat capacity, and `Continue`.
- **M3 — Optional Menu Pre-order & Guest Booking Form**: Category-filterable menu pre-order cards (thumbnail, dietary tag, IDR price, stepper) + guest info form (full name, WhatsApp, email, dietary notes, special requests) + bottom cost summary (`Table Deposit` or `Pre-order Total`) + `Proceed to Payment`.
- **M4 — Payment Checkout (Midtrans Snap) & Confirmation**: Dual-state screen:
  1. *Pending*: 15-min temporary seat hold countdown, order summary, and Midtrans Snap payment sheet (QRIS, Virtual Account, e-wallet).
  2. *Confirmed*: Auto-transitions upon Midtrans webhook verification to show booking code, table number, schedule, and button to open Digital E-Receipt.
- **M5 — Customer Lookup, E-Receipt & Self-Service**: Guest lookup form (`Booking Code` + `Email / WhatsApp`), Digital E-Receipt card (QR code, area, table, 2-hour duration, payment status badge), and `Reschedule` / `Cancel Booking` actions with H-24h policy confirmation dialog.

## 2. Browse & Post-Booking Self-Service Screens (M6 – M7)
- **M6 — Full Menu Catalog Preview (Browse Only)**: Search bar, category & dietary filters (`Vegetarian`, `Halal`, `Spicy`, `Gluten-Free`), full menu cards with AWS S3 photos, ingredient descriptions, IDR pricing, and sticky bottom `Book a Table` CTA.
- **M7 — Reschedule Date, Time & Table Picker**: Follow-up screen from M5 `Reschedule` (within H-24h limit) to pick a new date, available 30-min slot, and replacement table, with old vs new schedule comparison bar and confirm button.

## 3. Staff & Admin Operations Flow (M8 – M10)
- **M8 — Admin Login & Mobile Staff Dashboard**: Laravel Sanctum login (email & password) → tabbed mobile dashboard:
  - Tab 1: **Live Map** (instant toggle `Available`, `Occupied`, `Reserved`)
  - Tab 2: **Reservations** (daily list + guest search)
  - Tab 3: **Waitlist & Shifts** (walk-in queue + staff shifts)
  - Tab 4: **Analytics** (occupancy & daily revenue KPI cards)
- **M9 — Admin Booking Detail & Quick Action Bottom Sheet**: Slide-up sheet triggered from reservation rows or occupied tables on Live Map, showing guest info, dietary notes, special requests, pre-order items, Midtrans payment status, and quick actions (`Checked-in`, `Completed`, `No-Show`).
- **M10 — Admin Menu & Table Management Sheet**: Add/edit pre-order menu items with direct AWS S3 photo upload, stock availability toggle, and table operational status control (e.g., `Maintenance`).

## 4. Navigation Overlay & Edge Case States (M11 – M14)
- **M11 — Mobile Navigation Drawer (Overlay)**: Slide-in menu from hamburger icon with links to `Book a Table`, `Explore Menu`, `Find My Booking`, `Restaurant Info`, and `Staff Portal`.
- **M12 — Payment Expired / Timeout State**: Shown when the 15-min checkout timer expires; explains temporary hold auto-release and provides `Choose Another Table` CTA.
- **M13 — Empty & Unavailable Slot State**: Shown when all tables for the chosen date/time are full; suggests nearest available slots and `Join Walk-in Waitlist` CTA.
- **M14 — Offline / API Error Fallback Screen**: Connection/server error notice with `Try Again` action to prevent blank screen states.

## 5. FigCraft Execution Checklist
1. Create all 14 mobile frames (`390px` wide) using vertical auto-layout, assembled strictly from Phase 2–4 Atoms, Molecules, and Organisms.
2. Ensure all interactive tap targets (buttons, time slots, 2D table nodes) meet `>= 44px × 44px` minimum size.
3. Run `design.audit` on `05 - Mobile (390px)` to verify color tokens, Satoshi typography, and spacing before exporting `screenshot` and moving to Phase 6.
