# Phase 6 — Pages: Tablet (`768px`) & Desktop (`1440px`)

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Pages**: `06 - Tablet (768px)` & `07 - Desktop (1440px)`  
**Viewports**: Tablet `768 x 1024` & Desktop `1440 x 900`  
**UI Language**: Full English UI

---

## 1. Responsive Adaptation Rules (Mobile-First → Tablet → Desktop)
- **Tablet (`768 x 1024`)**:
  - Transforms from single-column stack to **2-column grids** for Menu Pre-order catalog and KPI cards.
  - 2D Floor Map fits cleanly within viewport width without horizontal scroll; order summary bar docks at the bottom.
  - Admin operations use a **collapsible side drawer** alongside the main workspace.
- **Desktop (`1440 x 900`)**:
  - **Booking Flow Split-View**: Left `65%` (Area filter tabs, 4–6 col time slot picker, interactive 2D SVG floor map) + Right `35%` (sticky reservation summary, guest form, or pre-order summary).
  - Menu catalog uses a **3-column grid**.
  - Admin Dashboard uses a persistent **`240px` left sidebar** (`Overview`, `Live Floor Map`, `Reservations`, `Waitlist & Shifts`, `Menu & Media`, `Analytics`), **4-column KPI row**, and side-by-side Live Floor Map + Daily Reservations list.

## 2. Public & Customer Booking Flow (D1 – D5 / T1 – T5)
- **D1 / T1 — Landing & Instant Search**: Full horizontal navbar (`DineBook` logo, `Reserve`, `Menu`, `My Booking`, `Staff Portal`, `Book a Table` CTA `#fad7b4`), split hero (headline left + restaurant ambiance visual right) with floating horizontal search bar (date, party size, time slot, `Find a Table`), 3-col area highlight cards (`Indoor`, `Outdoor`, `VIP`) & featured menu, plus full footer.
- **D2 / T2 — Interactive Floor Map & Time Slot Selection**: Desktop `65% / 35%` split-view (Tablet full-width + bottom bar). Left: area tabs, 4–6 col 30-min time slot grid, status legend, full-scale 2D SVG floor map. Right sticky sidebar: selected table details, 15-min hold notice, and `Continue`.
- **D3 / T3 — Optional Menu Pre-order & Guest Booking Form**: Two-column layout. Left: Guest info form (name, WhatsApp, email, dietary notes, special requests) + optional Menu Pre-order grid (2-col tablet / 3-col desktop) with category filters & steppers. Right sticky summary: deposit vs pre-order breakdown, H-24h free cancel/reschedule note, and `Proceed to Payment`.
- **D4 / T4 — Payment Checkout (Midtrans Snap) & Confirmation**: Centered checkout container / Midtrans Snap modal with 15-min hold countdown and itemized summary. Upon webhook verification, transitions to a 2-column confirmation page (schedule details left + downloadable Digital Ticket right).
- **D5 / T5 — Customer Lookup, E-Receipt & Self-Service**: Top lookup bar (`Booking Code` + `Email/WhatsApp`) → two-sided Digital E-Receipt card (left: monospace booking code, `Paid` badge, schedule, 2h duration, table number; right: large QR code + `Download Ticket`, `Reschedule`, `Cancel Booking` with H-24h policy).

## 3. Browse & Post-Booking Self-Service Pages (D6 – D7 / T6 – T7)
- **D6 / T6 — Full Menu Catalog Preview (Browse Only)**: 3-col desktop / 2-col tablet catalog with search bar, category tabs, dietary filter pills (`Vegetarian`, `Halal`, `Spicy`, `Gluten-Free`), high-res AWS S3 photos, ingredient descriptions, IDR pricing, and persistent `Book a Table` CTA.
- **D7 / T7 — Reschedule Date, Time & Table Modal / Split View**: Wide modal or split view showing new date, 30-min slots, and replacement 2D table map on the left, with side-by-side old vs new schedule comparison & H-24h validation on the right + `Confirm Reschedule`.

## 4. Staff & Admin Operations Workspace (D8 – D11 / T8 – T11)
- **D8 / T8 — Admin Login Page**: Full-screen split authentication layout (restaurant interior visual & operational quote left + Laravel Sanctum login card right).
- **D9 / T9 — Admin Main Operations Dashboard (Overview & Live Floor Map)**: `240px` sidebar (desktop) / collapsible drawer (tablet) + 4-col KPI row (`Occupancy Rate`, `Today's Bookings`, `Active Waitlist`, `Today's Revenue`) + side-by-side interactive Live Floor Map (quick status popover: `Available`, `Occupied`, `Reserved`) and searchable Daily Reservations table.
- **D10 / T10 — Admin Waitlist, Shift Management & Analytics View**: Sub-page for walk-in waitlist management, hourly staff shift matrix, and 2-col occupancy & deposit/pre-order revenue analytics charts.
- **D11 / T11 — Admin Menu, Media (S3) & Table Configuration View**: Master data management: pre-order menu table + add/edit modal with AWS S3 drag-and-drop photo dropzone, plus table configuration editor (table number, capacity, area, `pos_x`, `pos_y`, `Maintenance` status).

## 5. Overlays & Edge Case States (D12 – D14 / T12 – T14)
- **D12 / T12 — Admin Booking Detail Slide-Over Drawer**: Right slide-over drawer showing full guest details, dietary notes, special requests, pre-order items, Midtrans payment status, and quick actions (`Check-in`, `Complete`, `Mark No-Show`).
- **D13 / T13 — Payment Expired & No Slot Available States**: Centered timeout modal when the 15-min hold expires + empty state on floor map with nearest available slot suggestions.
- **D14 / T14 — Offline / API Error Fallback Banner & Screen**: Top error banner and centered fallback screen with `Try Again` action for Laravel/Midtrans connectivity issues.

## 6. FigCraft Execution Checklist
1. Build all screens on `06 - Tablet (768px)` and `07 - Desktop (1440px)` in `.figcraft/dinebook.figcraft` strictly from Phase 2–4 components.
2. Enforce consistent `65% / 35%` booking split-view and `240px` admin desktop sidebar proportions.
3. Run final `design.audit` across all pages (zero contrast/spacing errors) and export `screenshot`s before `implement_design` into `frontend/src/`.
