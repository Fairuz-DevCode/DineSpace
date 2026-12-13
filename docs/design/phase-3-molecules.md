# Phase 3 — Molecules

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `03 - Molecules`  
**Reference**: `@base-ui/react` (`Tabs.Root` / `Tabs.List` / `Tabs.Tab`, `Select`, `Dialog.Trigger`)

---

## 1. Component Inventory (Built from Phase 2 Atom Instances)
1. **Top Navigation Bar**
   - Mobile (`390px`): Brand logo (`DineBook`), `Find Booking` icon/pill, Hamburger menu button.
   - Desktop (`1440px`): Brand logo, Nav links (`Reserve`, `Menu`, `My Booking`), `Admin` link, Primary CTA (`Book a Table`).
2. **Area Filter Tabs** (`Tabs.Root` + `Tabs.List` + `Tabs.Tab`)
   - Tabs: `All Areas`, `Indoor`, `Outdoor`, `VIP`. Active tab indicator uses `#fad7b4`.
3. **Time Slot Picker Grid**
   - 3-column grid on Mobile (`390px`), 4–6 columns on Tablet/Desktop.
   - Includes inline banner: *"Tables are held for 15 minutes during checkout."*
4. **Menu Pre-order Item Card**
   - Thumbnail (`72x72` mobile / `96x96` desktop), Dish name, Dietary tag (`Vegetarian`, `Spicy`, `Gluten-Free`), Price (IDR), and `- / qty / +` stepper.
5. **Price Breakdown Row & Summary**
   - Displays either `Table Deposit (Rp 50,000)` **or** `Pre-order Total` + H-24h free reschedule/cancel note.
6. **Admin KPI Stat Card**
   - Metric label, large Satoshi Bold value (e.g., `78% Occupancy`, `42 Bookings`, `Rp 4.2M`), and trend badge.

## 2. FigCraft Execution Checklist
1. Compose every molecule using `instance.create` from `02 - Atoms` with auto-layout (`gap`, `padding`, `sizingH/sizingV`).
2. Convert each molecule into a reusable component (`component.create`) for Phase 4 & 5.
3. Run `design.audit` and `screenshot`.
