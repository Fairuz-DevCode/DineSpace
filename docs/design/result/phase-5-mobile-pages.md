# Phase 5 — Pages: Mobile First (`390px`) (Result)

**Target File**: [dinebook.figcraft](file:///home/allrole/Documents/Github/Booking%20Restourant/Dine%20Space/.figcraft/dinebook.figcraft) (`2,560,213 bytes`)  
**FigCraft Page**: `05 - Mobile (390px)` (`1866`)  
**Plan**: [phase-5-mobile-pages.md](../plan/phase-5-mobile-pages.md)  
**Audit Result**: `0 high` findings (`design.audit` on page `1866`, `33 medium`, `186 low`)

---

## A. Client Scope (`M0 – M12`, 13 Screens)

### 01 · Client Happy Path — Booking & Menu Flow (`M0 – M7`, Row 1)
- **M0 — Splash & Loading Screen** (`2420`): `Logo Mark & Wordmark` (`998`) + `Spinner` (`977`) + `"Preparing your table experience..."`
- **M1 — Landing & Hero** (`1870`): `Top Navigation Bar / Mobile` (`1105`, logo + `🔍` search + `☰` hamburger), full-bleed `390×200` restaurant hero photo, headline & `Find a Table` search CTA, and 2-column **Signature Menu** photo grid (*Truffle Wagyu Don* `Rp 185.000`, *Crispy Salmon Mentai* `Rp 145.000`).
- **M2 — Full Menu Catalog** (`2130`): `Search Input` (`874`), `Filter Chip Bar` (`1108`), `Menu Pre-order Card` (`1177` × 2: *Truffle Wagyu Don* & *Crispy Salmon Mentai*), sticky `"Book a Table"`.
- **M3 — Menu Item Detail** (`2421`): Full-width dish photo, `Status Badge` (`148`), title, price, full description, allergen note, kitchen notes `Textarea` (`904`), and sticky bottom bar (`Number Stepper` + `"Add · Rp 185.000"`).
- **M4 — Pre-order Cart** (`1872`): `Menu Pre-order Card` (`1177` × 2: *Truffle Wagyu Don* `Rp 185.000` × 1 & *Crispy Salmon Mentai* `Rp 145.000` × 1) dengan compact `Number Stepper` (`- qty +`), `Key-Value Summary Row` (`Pre-order Subtotal (2 items)` ↔ `Rp 330.000`), dan sticky `"Select Table & Time"`.
- **M5 — Floor Map & Time Slot** (`1871`): `Segmented Tab Switcher` (`1109`), `Time Slot Picker Grid` (`1260`), architectural 2D Floor Map dengan furnitur meja + kursi (`267, 273, 279, 285, 291, 297`) — digabung dalam satu layar tanpa dropdown area duplikat — plus sticky bottom bar (`Table T2 · Indoor`, `"Continue"`).
  - **M5b — Floor Map (Indoor)** (`2737`): Tab `Indoor` aktif, fokus area `Bar & Open Kitchen` + `T1–T4`.
  - **M5c — Floor Map (Outdoor)** (`2855`): Tab `Outdoor` aktif, fokus area `Outdoor Patio` (`O1–O3`).
  - **M5d — Floor Map (VIP)** (`2973`): Tab `VIP` aktif, fokus area `VIP Lounge` (`V1–V2`).
- **M6 — Payment Checkout (Midtrans)** (`1873`): `Countdown Banner` (`1231`), `Selection Option Card` (`1258`, `1259`), `Promo Code Input` (`1060`), `Key-Value Summary Row` (`1179`), sticky `"Confirm & Pay Rp 50.000"`.
- **M7 — Customer Lookup & E-Receipt** (`1874`): `Search Input` (`874`), `Digital Receipt / Ticket Card` (`1674`), `Alert Inline Banner` (`1229`).

### 02 · Client Self-Service — Reschedule & Navigation (`M8 – M9`, Row 2)
- **M8 — Reschedule Date, Time & Table** (`2131`): `Alert Inline Banner` (`1229`), `Time Slot Picker Grid` (`1260`), `2D Table Node` (`273`), sticky `"Confirm Reschedule"`.
- **M9 — Mobile Navigation Drawer** (`2341`): `Logo Mark & Wordmark` (`998`), close `Icon Button` (`854`), 5 navigation links, `"Book a Table"` CTA (`1016`).

### 03 · Client Error & Edge States (`M10 – M12`, Row 3)
- **M10 — Payment Expired State** (`2342`): `Status Badge` (`163` `Expired`), hold-released explanation, `"Choose Another Table"` CTA (`1016`).
- **M11 — Empty & Unavailable Slot State** (`2343`): `Segmented Tab Switcher` (`1109`), `Empty State Block` (`1232`), nearest available `Time Slot Chip` (`188` × 3).
- **M12 — Offline / API Error Fallback** (`2344`): `Status Badge` (`166`), connection lost fallback, `"Try Again"` CTA (`1016`).

---

## B. Admin Scope (`A1 – A3`, Row 4)

- **A1 — Admin Mobile Dashboard** (`2132`): `KPI Summary Card` (`1176`), 2× `User Profile Row` (`1178`), `Mobile Bottom Tab Bar` (`1341`).
- **A2 — Admin Booking Detail Sheet** (`2133`): Slide-up sheet with `User Profile Row` (`1178`), `Key-Value Summary Row` (`1179`), `Timeline Activity Item` (`1180`), `Check-in` (`1016`) & `No-Show` (`1018`).
- **A3 — Admin Menu & Table Sheet** (`2134`): `File Upload Dropzone` (`1061`), `Input Field` (`170`), `Switch` (`923`), `Segmented Tab Switcher` (`1109`), `Save Changes` (`1016`).
