# Phase 3 — Molecules (Result)

**Target File**: [dinebook.figcraft](file:///home/allrole/Documents/Github/Booking%20Restourant/Dine%20Space/.figcraft/dinebook.figcraft) (`100,342 bytes`)  
**FigCraft Page**: `03 - Molecules` (`1053`)  
**Plan**: [phase-3-molecules.md](../plan/phase-3-molecules.md)  
**Audit Result**: `0 high` findings (`design.audit` on page `1053`, `41 medium`, `185 low`)

---

## Implemented Molecules by Category (27 Components)

1. **01 · Form & Input Molecules**
   - `Form Field Group` (`1057`) — Label + `Select Trigger` (`898`) + helper text
   - `Search Bar with Filter` (`1058`) — `Search Input` (`874`) + `Icon Button` (`852` Outline)
   - `Phone Number Input Group` (`1059`) — `+62` `Select Trigger` (`898`) + WhatsApp number input + helper text
   - `Promo Code Input` (`1060`) — Promo input (`DINE15`) + `Button` (`1014` `Apply`) + `success/700` status feedback
   - `File Upload Dropzone` (`1061`) — Dashed `Borders/default` dropzone on `Surface/default` + upload icon + S3 hint + `Button` (`1014` `Choose File`)
   - `Password Strength Field` (`1062`) — `Input Field` (`174` Focus) + `Progress Bar` (`981` Success) + `success/700` strength rules

2. **02 · Navigation & Filtering Molecules**
   - `Top Navigation Bar / Desktop` (`1104`, `1440×72`) — `Logo Mark & Wordmark` (`998`) + 4 `Link / Anchor` (`861`: `Reserve`, `Menu`, `My Booking`, `Admin`) + `Button` (`1016` `Book a Table`)
   - `Top Navigation Bar / Mobile` (`1105`, `390×64`) — `Logo Mark & Wordmark` (`996`) + `44×44` `Hamburger Button` (`2481`)
   - `Breadcrumb Trail` (`1106`) — `Breadcrumb Item` (`948`) + `/` + `DB-2026-8412`
   - `Pagination Controls` (`1107`) — `"Showing 1–10 of 120"` + `Icon Button` (`852`) + `Pagination Item` (`944`, `946`) + `Icon Button` (`852`)
   - `Filter Chip Bar` (`1108`) — `Filter Chip`s (`933` `Indoor`, `931` `Outdoor`, `VIP`, `Paid`, `Pending`) + `Button` (`1012` `Reset`)
   - `Segmented Tab Switcher` (`1109`) — Clean white pill bar (`Surface/default` + `Borders/default` `1px`) with `Tab Trigger`s (`940` `All`, `942` `Indoor`, `Outdoor`, `VIP`)

3. **03 · Cards & Data Display Molecules**
   - `KPI Summary Card` (`1176`) — `"Occupancy Rate"` + `"78%"` + `Status Badge` (`148`)
   - `Menu Pre-order Card` (`1177`, `358px`) — `Image Aspect Frame` (`990` `76×76` with *Truffle Wagyu Don* photo) + `"Truffle Wagyu Don"` + `Status Badge` (`148`) + `Price / Currency` (`960`) + compact `Number Stepper` (`883`)
   - `User Profile Row` (`1178`) — `Avatar` (`955`) + `"Alex Rivera"` + email + `Status Badge` (`160` `Paid`)
   - `Key-Value Summary Row` (`1179`) — `"Table Deposit (4 guests)"` ↔ `"Rp 50,000"`
   - `Timeline Activity Item` (`1180`) — `success/default` dot + vertical connector + `"Payment Confirmed"` + `Status Badge` (`160`) + timestamp
   - `Rating Summary Block` (`1181`) — `Rating Star & Score` (`965`) + `"· Based on 128 verified diners"`

4. **04 · Feedback, Alert & Overlay Molecules**
   - `Alert Inline Banner` (`1229`) — `Surface/info` + `information/700` icon & H-24h reschedule/cancel notice
   - `Toast Notification` (`1230`) — `Status Badge` (`160`) + `"Reservation DB-2026-8412 confirmed"` + `Icon Button` (`854`)
   - `Countdown Banner` (`1231`) — `Surface/warning` + `Borders/warning` + clock icon + `"Table held for payment"` + `14:59` monospace pill
   - `Empty State Block` (`1232`) — `"No tables available for this slot"` + waitlist prompt + `Button` (`1016` `Join Waitlist`)
   - `Confirmation Prompt Box` (`1233`) — `"Cancel this reservation?"` + `Button` (`1014` `Keep Booking`) + `Button` (`1018` `Confirm Cancel`)
   - `Skeleton List Row` (`1301`) — `Skeleton Placeholder` (`984` `Avatar` + `983` `TextLine` × 2) untuk loading row reservasi/tamu
   - `Skeleton Card` (`1302`) — `Skeleton Placeholder` (`985` `CardBlock` `80×80` + `983` `TextLine` × 3) untuk loading card menu/floor plan

5. **05 · Interactive Selection Molecules**
   - `Selection Option Card / Selected` (`1258`) — `Surface/action-subtle`, `2px` `Borders/action`, `Radio Button` (`917` `Table Deposit Only`), `Price / Currency` (`960`)
   - `Selection Option Card / Unselected` (`1259`) — `Surface/default`, `1px` `Borders/default`, `Radio Button` (`914` `Pre-order Menu`), `Price / Currency` (`960` `Rp 235.000`)
   - `Time Slot Picker Grid` (`1260`) — 3×2 grid of `Time Slot Chip` (`188`, `190`, `192` for `18:00–20:30`) + availability legend
   - `Quantity & Price Line Item` (`1261`) — Dish title + unit price + `Number Stepper` (`883` `2 qty`) + `Price / Currency` (`960` `Rp 370.000`)
