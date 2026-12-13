# Phase 4 — Components / Organisms

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `04 - Organisms`  
**Reference**: `@base-ui/react` (`Dialog.Root` / `Dialog.Popup`, `Tabs`, `Select`)

---

## 1. Organism Inventory
1. **Interactive 2D SVG Floor Map Canvas**
   - Area Filter Tabs at top + Legend (`Available`, `Selected`, `Reserved`, `Occupied`).
   - 2D restaurant layout frame (`Indoor`, `Outdoor`, `VIP` zones, entrance, bar counter) populated with **Table Node** instances positioned via `pos_x`, `pos_y`.
   - Mobile (`390px`): horizontally scrollable/zoomable container (`min-h-[340px]`) + sticky bottom selected-table bar.
2. **Guest Booking Form & Pre-order Drawer**
   - Step 1: Date, Time Slot Picker, Party Size.
   - Step 2: Optional Menu Pre-order list + sticky total bar.
   - Step 3: Guest Info (`Full Name`, `WhatsApp`, `Email`, `Dietary Notes`, `Special Requests`).
3. **Midtrans Snap Payment Card / Modal** (`Dialog.Root`)
   - Shows 15-minute temporary hold countdown timer, itemized summary (Deposit or Pre-order), and Midtrans Snap payment trigger.
4. **Digital E-Receipt / Ticket Card**
   - Booking Code (monospace), QR placeholder, Area + Table Number, Date & 2h Time Slot, Payment Status (`Paid`), and `Reschedule` / `Cancel Booking` actions (with H-24h policy state).
5. **Admin Live Floor Map & Operations Panel**
   - Live Floor Map with quick status popover (`Available` / `Occupied` / `Reserved`) + Daily Reservations table + Waitlist & Shift drawer.

## 2. FigCraft Execution Checklist
1. Assemble organisms strictly from Atom & Molecule instances.
2. Ensure touch-friendly spacing on mobile variants (`>= 44px` interactive targets).
3. Run `design.audit` and `screenshot`.
