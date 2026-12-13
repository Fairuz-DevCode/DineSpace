# Phase 5 — Pages: Mobile First (`390px`)

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `05 - Mobile (390px)`  
**Viewport**: `390 x 844` (iPhone 14/15 base width)  
**UI Language**: Full English UI

---

## A. Client Scope (`M0 – M12`)

### 1. Happy Path — Booking & Menu Flow (`M0 – M7`)
- **M0 — Splash & Loading Screen**: `DineBook` logo mark & wordmark + `Spinner` + `"Preparing your table experience..."`.
- **M1 — Landing & Hero**: Clean mobile navbar (`DineBook` logo mark + `44×44` search icon + `44×44` hamburger button), full-bleed `390×200` restaurant hero photo, headline & `Find a Table` search CTA, and 2-column **Signature Menu** photo grid (*Truffle Wagyu Don*, *Crispy Salmon Mentai*).
- **M2 — Full Menu Catalog**: Search bar, filter chips, menu pre-order cards with real photos (*Truffle Wagyu Don* & *Crispy Salmon Mentai*), and sticky `Book a Table` CTA.
- **M3 — Menu Item Detail (Product Detail)**: Full-width dish photo, status badge, dish title, IDR price, full ingredient description, allergen & Halal notice, kitchen notes `Textarea`, `Number Stepper`, and sticky `"Add · Rp ..."` bar.
- **M4 — Pre-order Cart**: Daftar item menu yang sudah ditambahkan (*Truffle Wagyu Don*, *Crispy Salmon Mentai*) lengkap dengan `- qty +` `Number Stepper`, `Pre-order Subtotal`, dan tombol sticky `"Select Table & Time"`.
- **M5 — Interactive Floor Map & Time Slot**: Area filter tabs (`All`, `Indoor`, `Outdoor`, `VIP`), 30-min interval time slots, dan architectural 2D floor map (`Bar & Open Kitchen` + bar stools, `Outdoor Patio`, `VIP Lounge`, `Main Entrance`, top-down `2D Table Node` furniture with chairs) dalam satu layar terpadu tanpa dropdown area terpisah, plus sticky bottom bar (`Table T2 · Indoor`, `"Continue"`).
- **M6 — Payment Checkout (Midtrans Snap)**: 15-min `Countdown Banner`, `Selection Option Card` (`Table Deposit Only` vs `Pre-order Menu`), `Promo Code Input`, `Key-Value Summary Row`, and `"Confirm & Pay"` CTA.
- **M7 — Customer Lookup & Digital E-Receipt**: Booking lookup search (`DB-2026-8412`), `Digital Receipt / Ticket Card`, and H-24h reschedule/cancel policy banner.

### 2. Self-Service & Navigation (`M8 – M9`)
- **M8 — Reschedule Date, Time & Table**: H-24h policy notice, 30-min time slot picker, replacement table selector, and `Confirm Reschedule`.
- **M9 — Mobile Navigation Drawer**: Slide-in menu from hamburger button (`Book a Table`, `Explore Menu`, `Find My Booking`, `Restaurant Info`, `Staff Portal`).

### 3. Error & Edge States (`M10 – M12`)
- **M10 — Payment Expired / Timeout State**: Shown when the 15-min hold expires; explains auto-release and provides `Choose Another Table`.
- **M11 — Empty & Unavailable Slot State**: Shown when all tables for the chosen slot are full; suggests nearest available slots and `Join Waitlist`.
- **M12 — Offline / API Error Fallback**: Connection lost notice with `Try Again` action.

---

## B. Admin Scope (`A1 – A3`)

- **A1 — Admin Mobile Dashboard**: Compact admin header, KPI summary card, daily reservation list (`User Profile Row`), and `Mobile Bottom Tab Bar` (`Map`, `Bookings`, `Waitlist`, `Stats`).
- **A2 — Admin Booking Detail Bottom Sheet**: Slide-up sheet showing guest profile, deposit breakdown, Midtrans payment timeline, and quick actions (`Check-in Guest`, `Mark No-Show`).
- **A3 — Admin Menu & Table Management Sheet**: AWS S3 photo upload dropzone, dish/stock toggle, table status switcher, and `Save Changes`.

---

## FigCraft Execution Checklist
1. Separate **Client Scope (`M0–M12`)** and **Admin Scope (`A1–A3`)** cleanly on `05 - Mobile (390px)` with generous header spacing.
2. Ensure all interactive tap targets (buttons, time slots, 2D table nodes, hamburger) meet `>= 44px` minimum touch size where applicable and fit `390px` with zero horizontal clipping.
3. Run `design.audit` on `05 - Mobile (390px)` (`0 high` findings) and capture `screenshot`.
