# Phase 6 — Pages: Tablet (`768px`) & Desktop (`1440px`)

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Pages**: `06 - Tablet (768px)` & `07 - Desktop (1440px)`

---

## 1. Responsive Adaptation Rules (Mobile-First → Tablet → Desktop)
- **Tablet (`768 x 1024`)**:
  - 2-column Menu Pre-order grid & 2-column KPI cards.
  - Floor Map fits without horizontal scroll; summary bar docks at bottom.
  - Admin Dashboard uses collapsible side drawer + main content area.
- **Desktop (`1440 x 900`)**:
  - **Booking Flow Split-View**: Left `65%` = Area Tabs + Time Slot Grid + Interactive 2D Floor Map; Right `35%` = Sticky Booking Summary & Guest Form / Pre-order Drawer.
  - **Menu Pre-order**: 3-column card grid.
  - **Admin Dashboard**: Persistent `240px` left sidebar (`Overview`, `Live Floor Map`, `Reservations`, `Waitlist & Shifts`, `Menu & Media`, `Analytics`) + main workspace with 4-column KPI row and split Live Floor Map + Reservation list.

## 2. FigCraft Execution Checklist
1. Build all 6 core screens on `06 - Tablet (768px)` and `07 - Desktop (1440px)` reusing Phase 2–4 components.
2. Run final `design.audit` (gate: zero critical contrast/spacing errors) and `screenshot` on all pages.
3. Ready for `implement_design` into `frontend/src/`.
