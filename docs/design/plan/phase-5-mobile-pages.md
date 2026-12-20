# Phase 5 Plan — Mobile Screens (`05 - Mobile (390px)`)

> **Target File**: `.figcraft/dinebook.figcraft` · Page `05 - Mobile (390px)` (Page ID `1866`)
> **Base Viewport**: `390 × 844` (standard mobile; variable height for scrollable flows & compact overlays)
> **Theme Parity**: Full **Light Mode (Left)** + **Warm Espresso Dark Mode (Right)**
> **Prototype Architecture**: Strict Client ↔ Admin flow isolation (**1,128 live prototype interactions** on Page 5)

---

## 1. Strategic Objectives & Domain Rules
1. **End-to-End Client Booking & Pre-order Flow (`M0–M18f`)**:
   - Cover 100% of the guest journey: Splash (`M0`) → Branch Discovery & Quick Reserve (`M1–M1f`) → Full Menu Catalog & Category Filters (`M2–M2f`) → Menu Item Details (`M3–M3f`) → Pre-order Cart, Voucher Selection & Dietary Notes (`M4–M4c`) → Interactive 2D Floor Map (`Indoor`, `Outdoor`, `VIP`) & Compact Date Picker (`M5–M5f`) → Table Deposit Rule (`M6`, `Rp 50.000` waived if pre-ordering) → Customer Auth & 6-Digit OTP (`M7–M9`) → Midtrans Snap Payment Selection & Active Pay (`VA`, `QRIS`, `PayLater` — `M10–M11c`) → Confirmed E-Ticket & Lookup (`M12–M13`) → Booking History, Detail, Cancel/Refund & Reschedule (`M14–M17`) → Account, Profile, Vouchers, Dietary Preferences, Branches & Refund Policy (`M18–M18f`).
2. **End-to-End Admin / Staff Mobile Operations (`A0–A18`)**:
   - Cover 100% of restaurant operations: Staff Login (`A0`) → Dark Espresso Revenue & Occupancy Dashboard (`A1`) → Filterable Bookings (`A2–A2f`) → Booking Detail & Check-in (`A3–A4`) → Walk-in Booking & Pre-order Flow (`A5–A11`) → QR E-Ticket Scanner (`A12`) → Live Menu & Stock Manager + Edit/Add Dish (`A13–A15`) → Staff Profile (`A16–A16b`) → Voucher & Promo Control + Editor (`A17–A18`).
3. **Complete Resilience & Edge-State Coverage**:
   - **Client Errors & Empty States (`E1–E7`, `M14e`)**: Payment Expired (15m hold released), Payment Failed, Fully Booked, Empty Menu Search, Empty Cart, Booking Code Not Found, Offline/API Error, Empty History.
   - **Admin Errors & Empty States (`AE1–AE5`)**: Invalid/Used QR Ticket, Empty Bookings, Walk-in Payment Failed, Server Error, Session Expired.
   - **Skeleton Loaders (`S1–S6` Client, `AS1–AS8` Admin)**: Shimmer frames structurally mirroring every core list, grid, cart, voucher, detail, and editor screen.
   - **Interactive Dropdown & Calendar Overlays**: Client overlays (`Date`, `Month`, `Time Slot`, `Week`, `Area`, `Indoor Table`, `Select Date`) + Admin overlays (`Applies To`, `Date`, `Discount Type`, `Table`, `Target Guest`, `Time Slot`, `Valid Until`).

---

## 2. Mobile UX, Ergonomics & Visual Specifications (`390px`)
- **Margins & Content Grid**: `16px` horizontal margin (`358px` content width), `12px` gutter, `16px` top safe padding.
- **Navigation Chrome**:
  - **Client Tab Screens (`M1`, `M14`, `M18`)**: Floating Bottom Nav (`358 × 58px` pill, `shadow-md`, `#FFFFFF` Light / `#262220` Dark) with 3 tabs (`Home`, `Bookings`, `Profile`).
  - **Admin Tab Screens (`A1`, `A2`, `A12`, `A13`, `A16`)**: Floating Bottom Nav (`358 × 58px` pill) with 5 tabs (`Dashboard`, `Bookings`, `QR Scan`, `Menu`, `Profile`).
  - **Sub-Screens**: Full-width header with `38×38` Back Arrow circle + bold `18px` Page Title (`Top Navigation Bar / Mobile`).
- **Sticky Bottom Action Bar Rules**:
  - Horizontal `spaceBetween` bar (`padding: 14px 16px`, top `1px` border): Left stacked summary (`Total · Rp 586.500` or `Table T2 · Indoor / 4 Seats · 19:00–21:00`), Right Warm Amber pill CTA (`#C87A2B` Light / `#E09142` Dark).
  - **Reschedule Consistency (`M16`, `M16b`, `M16c`, `M16d`)**: All 4 reschedule floor-map screens MUST include `M2 Selected Info` on the left and a unified `"Reschedule"` (`136 × 44px`) CTA button on the right (never `"Continue"` or `"Confirm Reschedule"`).
  - **Date Picker Ergonomics**: Remove redundant top-right Date pill button on floor map headers; clicking the inline `Date` dropdown opens the compact Calendar Date Picker overlay (`Select Date`).
- **Floating Action Button (`48 × 48px`)**:
  - Placed bottom-right above navigation chrome on `M4`, `A2`, `A13`, `A17` (`#C87A2B` Light / `#E09142` Dark).
- **Keyboard Clearance**:
  - Auth (`M7–M9`, `A0`) and note/input screens position primary actions cleanly above on-screen keyboard zones so buttons are never cramped or buried.

---

## 3. Planned Prototype User Journeys (Client vs Admin Isolation)

```mermaid
flowchart LR
  M0["M0 Splash"] --> M1["M1 Landing & Hero"]
  M1 --> M2["M2 Full Menu"] --> M3["M3 Dish Detail"] --> M4["M4 Pre-order Cart"]
  M4 --> M4b["M4b Vouchers"]
  M4 --> M5["M5 Floor Map (Indoor/Outdoor/VIP)"]
  M1 --> M5
  M5 --> M6["M6 Deposit (if Table-Only)"] --> M7["M7 Login / M8 OTP"]
  M5 --> M10["M10 Midtrans Select (VA/QRIS/PayLater)"]
  M7 --> M10 --> M11["M11 Active Payment"] --> M12["M12 Confirmed E-Ticket"]
  M14["M14 History"] --> M15["M15 Detail"] --> M16["M16 Reschedule"] --> M17["M17 Rescheduled"]
  M15 --> M15b["M15b Cancel & Refund"]
```

```mermaid
flowchart LR
  A0["A0 Staff Login"] --> A1["A1 Dashboard"]
  A1 --> A2["A2 Bookings (6 Filters)"] --> A3["A3 Detail (Upcoming)"] --> A4["A4 Detail (Seated)"]
  A2 --> A5["A5 Walk-in Type"] --> A6["A6 Walk-in Menu"] --> A7["A7 Walk-in Cart"] --> A8["A8 Walk-in Floor Map"]
  A8 --> A9["A9 Midtrans Select"] --> A10["A10 Active Pay"] --> A11["A11 Confirmed"]
  A1 --> A12["A12 QR Ticket Scanner"]
  A1 --> A13["A13 Menu & Stock"] --> A14["A14 Edit Dish / A15 Add Dish"]
  A1 --> A16["A16 Staff Profile"] --> A17["A17 Voucher Control"] --> A18["A18 Edit Voucher"]
```

---

## 4. Verification Criteria
- [x] Every Client & Admin screen mirrored cleanly into Light (left) and Warm Espresso Dark (right).
- [x] Zero cross-links leaking between Client (`M*`) and Admin (`A*`) prototype graphs.
- [x] All `M16–M16d` sticky bars unified with `M2 Selected Info` + `"Reschedule"` CTA.
- [x] All `AS6` Admin Voucher Skeletons match Admin `A17` (no Client promo code input).
