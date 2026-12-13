# Phase 5 — Pages: Mobile First (`390px`)

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `05 - Mobile (390px)`  
**Viewport**: `390 x 844` (iPhone 14/15 base width)

---

## 1. Screen Inventory (Full English UI)
1. **M1 — Landing & Instant Search**
   - Compact Navbar, warm hero headline, quick Date + Party Size + Time Slot selector, `#fad7b4` CTA (`Find a Table`), restaurant area highlights (Indoor/Outdoor/VIP).
2. **M2 — Interactive Floor Map & Time Slot Selection**
   - Area Filter Tabs, 30-min Time Slot Picker, 2D SVG Floor Map (`pos_x`, `pos_y` tables), sticky bottom bar showing selected table + `Continue`.
3. **M3 — Optional Menu Pre-order & Guest Booking Form**
   - Collapsible/tabbed Menu Pre-order cards + Guest Information form + Deposit vs Pre-order summary + `Proceed to Payment`.
4. **M4 — Payment Checkout (Midtrans Snap) & Confirmation**
   - 15-minute hold countdown, Midtrans Snap payment sheet, and transition to Confirmation state.
5. **M5 — Customer Lookup, E-Receipt & Self-Service**
   - Lookup form (`Booking Code` + `Email / WhatsApp`), Digital E-Receipt ticket, and `Reschedule` / `Cancel` modal (H-24h rule).
6. **M6 — Admin Login & Mobile Staff Dashboard**
   - Sanctum Login screen + Tabbed Mobile Dashboard (`Live Map`, `Reservations`, `Waitlist & Shifts`, `Analytics`).

## 2. FigCraft Execution Checklist
1. Create 6 mobile frames (`390px` wide) with vertical auto-layout.
2. Run `design.audit` across `05 - Mobile (390px)` and export `screenshot` for review.
