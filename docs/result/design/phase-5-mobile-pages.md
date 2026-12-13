# Phase 5 Result — Mobile Screens (`05 - Mobile (390px)`)

> **Design Source**: [dinebook.figcraft](../../../.figcraft/dinebook.figcraft) · Page `05 - Mobile (390px)` (Page ID `1866`)
> **Verified Audit**: **264 total frames** (**134 Light Mode** on left + **130 Warm Espresso Dark Mode** on right) · **1,128 live prototype interactions** · **Strict Client / Admin flow isolation verified**

---

## 1. Mobile Page Summary & Architecture (`390px`)
- **Canvas Separation**:
  - **Left Zone (Light Mode)**: `134` frames (`#FFFFFF` / `#FAF8F5` surfaces, `#1C1917` text, `#C87A2B` Warm Amber accent).
  - **Right Zone (Warm Espresso Dark Mode)**: `130` frames (`#12100E` canvas, `#231F1D` cards, `#262220` nav, `#2A2523` inputs/skeletons, `#E09142` accent).
- **Navigation Shell**:
  - **Client Tabs**: Floating Bottom Nav (`358 × 58px` pill) — `Home` (`M1`), `Bookings` (`M14`), `Profile` (`M18`).
  - **Admin Tabs**: Floating Bottom Nav (`358 × 58px` pill) — `Dashboard` (`A1`), `Bookings` (`A2`), `QR Scan` (`A12`), `Menu` (`A13`), `Profile` (`A16`).
- **Key UX Polish Applied on Mobile (Light & Dark)**:
  - **Reschedule (`M16`, `M16b`, `M16c`, `M16d`)**: Unified horizontal `spaceBetween` sticky bar with `M2 Selected Info` on the left and `"Reschedule"` (`136 × 44px`) CTA button on the right; compact Calendar Date Picker overlay wired to Date dropdown; redundant top-right date button removed.
  - **Auth & Form Ergonomics**: Clean spacing above keyboard zones; enlarged `Textarea` fields for dietary/special requests.
  - **Bottom-Right `+` FAB (`48 × 48px`)**: Consistent placement across `M4`, `A2`, `A13`, and `A17`.
  - **Skeleton Parity**: All Client (`S1–S6`) and Admin (`AS1–AS8`) skeletons mirror their live screens (`AS6` stripped of promo input to match Admin `A17`).

---

## 2. Prototype Wiring & Isolation Summary (`1,128` Interactions)
- **Client Flow Graph (`M0–M18f`)**:
  - `M0` (Splash auto/tap) → `M1` (Landing) → `M1c` (Area Dropdown) / `M1d–M1f` (Area Selected) / `M2–M2f` (Menu & 5 Category Filters) / `M3–M3f` (6 Dish Details).
  - `M2` / `M3` → `M4` (Pre-order Cart) → `M4b` (Vouchers) & `M4c` (Kitchen Notes) → `M5–M5d` (Indoor/Outdoor/VIP Floor Maps) + `M5e` (Table Dropdown) + `M5f` (Select Date Calendar).
  - `M5` → `M6` (Table Deposit `Rp 50.000` if table-only) → `M7` (Login) / `M7b` (Sign Up) / `M7c` (Reset) → `M8` (6-Digit OTP) → `M9` (New Password).
  - `M5` / `M7` → `M10–M10c` (Midtrans Select: VA / QRIS / PayLater) → `M11–M11c` (Midtrans Active Pay) → `M12` (Confirmed E-Ticket) / `M13` (Lookup).
  - `M14–M14e` (Booking History & Tabs) → `M15` (Detail/E-Ticket) → `M15b` (Cancel & Refund) / `M16–M16d` (Reschedule Floor Maps + Calendar Overlay) → `M17` (Reschedule Confirmed).
  - `M18` (Profile) → `M18b` (Edit Profile) → `M18b2` (Photo Sheet), `M18c` (Vouchers), `M18d` (Dietary), `M18e` (Help & Branches), `M18f` (Policy).
- **Admin Flow Graph (`A0–A18`, Strictly Isolated from Client)**:
  - `A0` (Staff Portal Login) → `A1` (Dashboard + Month/Week Overlays) → `A2–A2f` (Bookings + 5 Status Tabs) → `A3` (Upcoming Detail) → `A4` (Seated Detail).
  - `A2` (`+` FAB) → `A5` (Walk-in Type) → `A6` (Walk-in Menu) → `A7` (Walk-in Cart) → `A7b` (Vouchers) → `A8–A8c` (Walk-in Floor Map + Date/Time/Table Overlays) → `A9–A9c` (Midtrans Select) → `A10–A10c` (Midtrans Active Pay) → `A11` (Payment Confirmed).
  - `A12` (QR Ticket Scanner) → `A3` / `A4` (Valid Ticket) or `AE1` (Invalid/Used QR Ticket).
  - `A13` (Menu & Stock List) → `A14` (Edit Menu Item) → `A14b` (Upload Photo) / `A15` (Add Menu Item).
  - `A16` (Staff Profile) → `A16b` (Change Photo) / `A17` (Voucher Control) → `A18` (Create/Edit Voucher + Discount Type / Applies To / Target Guest / Valid Until Overlays).

---

## 3. Exhaustive Mobile Screen Catalog (All 134 Unique Screens · Light & Dark Node IDs)

| Screen Name | Light ID (`w×h`) | Dark ID (`w×h`) | Key On-Screen Elements / Copy |
| :--- | :--- | :--- | :--- |
| `M0 — Splash & Loading Screen` | `2420` (390×844) | `29264` (390×844) |  |
| `M1 — Landing & Hero` | `1870` (390×844) | `27570` (390×844) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M1c — Area Dropdown Overlay` | `5171` (358×180) | `30859` (358×180) | Indoor Dining (2 seats) · Indoor Dining (4 seats) · Outdoor Terrace (4 seats) · VIP Lounge (6 seats) |
| `M1d — Landing (Indoor 4 Seats)` | `6176` (390×844) | `27966` (390×844) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M1e — Landing (Outdoor Selected)` | `6310` (390×844) | `27834` (390×844) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M1f — Landing (VIP Selected)` | `6444` (390×844) | `27702` (390×844) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M2 — Full Menu Catalog` | `2130` (390×844) | `28784` (390×844) | 6 dishes · Full Menu · Search menu, wagyu, dessert... · All |
| `M2b — Menu Catalog (Wagyu)` | `6653` (390×844) | `29145` (390×844) | 2 dishes · Full Menu · Search menu, wagyu, dessert... · All |
| `M2c — Menu Catalog (Seafood)` | `6746` (390×844) | `29099` (390×844) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2d — Menu Catalog (Dessert)` | `6839` (390×844) | `29053` (390×844) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2e — Menu Catalog (Drinks)` | `6932` (390×844) | `29007` (390×844) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2f — Menu Catalog (Snack)` | `7025` (390×844) | `28961` (390×844) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M3 — Menu Item Detail (Truffle Wagyu Don)` | `2421` (390×844) | `29271` (390×844) | Truffle Wagyu Don · Rp 185.000 · Description · Contains: Egg, Soy, Beef · Halal Certified |
| `M3b — Menu Item Detail (Crispy Salmon Mentai)` | `5310` (390×844) | `29436` (390×844) | Crispy Salmon Mentai · Rp 145.000 · Description · Contains: Fish, Egg, Soy · Halal Certified |
| `M3c — Menu Item Detail (Wagyu Tataki)` | `5337` (390×844) | `29403` (390×844) | Wagyu Tataki · Rp 165.000 · Description · Contains: Beef, Soy · Halal Certified |
| `M3d — Menu Item Detail (Matcha Tiramisu)` | `5364` (390×844) | `29370` (390×844) | Matcha Tiramisu · Rp 75.000 · Description · Contains: Dairy, Egg, Gluten · Vegetarian |
| `M3e — Menu Item Detail (Burnt Basque Cheesecake)` | `7196` (390×844) | `29337` (390×844) | Burnt Basque Cheesecake · Rp 75.000 · Description · Contains: Dairy, Egg · Vegetarian · Halal Certified |
| `M3f — Menu Item Detail (Crispy Truffle Fries)` | `7231` (390×844) | `29304` (390×844) | Crispy Truffle Fries · Rp 65.000 · Description · Contains: Dairy · Vegetarian · Halal Certified |
| `M4 — Pre-order Cart` | `1872` (390×844) | `28439` (390×844) | + Add more · Total · Rp 586.500 · Pre-order Cart |
| `M4b — Select Voucher / Promo` | `5601` (390×844) | `30886` (390×844) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `M4c — Kitchen & Dietary Notes` | `12160` (390×844) | `30934` (390×844) | Kitchen & Dietary Notes · Quick Requests · Special Instructions · Save Notes |
| `M5 — Floor Map (Indoor)` | `2737` (390×844) | `28290` (390×844) | Table T2 · Indoor · 2 Seats · 19:00–21:00 · Select Table · Date |
| `M5b — Floor Map (Indoor 4 seats)` | `5417` (390×844) | `28343` (390×844) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Select Table · Date |
| `M5c — Floor Map (Outdoor)` | `2855` (390×844) | `28194` (390×844) | Table O3 · Outdoor Patio · 4 Seats · 19:00–21:00 · Select Table · Date |
| `M5d — Floor Map (VIP)` | `2973` (390×844) | `28098` (390×844) | Table V1 · VIP Lounge · 8 Seats · 19:00–21:00 · Select Table · Date |
| `M5e — Indoor Table Dropdown Overlay` | `5464` (358×96) | `30868` (358×96) | Table T2 · Indoor (2 seats) · Table T2 · Indoor (4 seats) |
| `M5f — Select Date Bottom Sheet` | `7445` (390×387) | `31061` (390×387) | Select Date · ‹ · December 2026 · › |
| `M6 — Table Deposit Required (Rp 50.000)` | `1873` (390×844) | `28669` (390×844) | Deposit Due · Rp 50.000 · Table Deposit · Thu, 17 Dec · 19:00–21:00 · 2 Guests |
| `M7 — Customer Login` | `3292` (390×844) | `30229` (390×844) | Sign in to DineBook · Email or WhatsApp Number · Sign In · Don't have an account? Sign Up |
| `M7b — Customer Sign Up` | `3293` (390×844) | `30319` (390×844) | Create Account · Save your bookings and manage reservations anytime. · Full Name · WhatsApp Number |
| `M7c — Reset Password` | `3294` (390×844) | `30413` (390×844) | Reset Password · Email or WhatsApp Number · Send OTP Code · Back to Sign In |
| `M8 — OTP Verification` | `3295` (390×844) | `30587` (390×844) | Enter OTP Code · Resend OTP in 00:45 · Verify & Continue · 4 |
| `M9 — Create New Password` | `4039` (390×844) | `30498` (390×844) | Create New Password · New Password · Confirm New Password · Save New Password |
| `M10 — Midtrans Select Payment` | `3210` (390×844) | `29519` (390×844) | Choose Payment Method · Rp 50.000 · ▼ · Continue to BCA Virtual Account |
| `M10b — Midtrans Select Payment (E-Wallet & QRIS)` | `4849` (390×844) | `29801` (390×844) | Choose Payment Method · Rp 50.000 · ▼ · Continue to GoPay |
| `M10c — Midtrans Select Payment (PayLater)` | `4943` (390×844) | `29707` (390×844) | Choose Payment Method · Rp 50.000 · ▼ · Continue to Akulaku |
| `M11 — Midtrans Payment (Virtual Account)` | `3211` (390×844) | `29933` (390×844) | Rp 50.000 · Complete payment within · Virtual Account Number · Account Name: DineBook Midtrans Escrow |
| `M11b — Midtrans Payment (QRIS)` | `4081` (390×844) | `30085` (390×844) | Rp 50.000 · Complete payment within · Scan QRIS Code · NMID: ID1020030040050 · DineBook Resto |
| `M11c — Midtrans Payment (PayLater)` | `5395` (390×844) | `30009` (390×844) | Rp 50.000 · Complete payment within · PayLater Account · Tenor: Pay in 30 days or 3x–12x installments |
| `M12 — Payment Confirmed` | `3212` (390×844) | `30161` (390×844) | Payment Confirmed! · Back to Home · ✓ · View E-Ticket & Receipt |
| `M13 — Customer Lookup & E-Receipt` | `1874` (390×844) | `28710` (390×844) | E-Ticket & Receipt · Show this QR to our host upon arrival · View Booking History · DineBook · Senopati |
| `M14 — Booking History` | `3296` (390×844) | `30642` (390×844) | 3 bookings · Booking History · All · Upcoming |
| `M14b — Booking History (Upcoming)` | `7826` (390×844) | `30811` (390×844) | 1 upcoming · Booking History · All · Upcoming |
| `M14c — Booking History (Completed)` | `7881` (390×844) | `30766` (390×844) | 1 completed · Booking History · All · Upcoming |
| `M14d — Booking History (Cancelled)` | `7936` (390×844) | `30721` (390×844) | 1 cancelled · Booking History · All · Upcoming |
| `M14e — Empty Booking History` | `4023` (390×844) | `29254` (390×844) | No Reservations Yet |
| `M15 — Booking Detail / E-Ticket (Rescheduled)` | `7705` (390×844) | `28747` (390×844) | E-Ticket & Receipt · Show this QR to our host upon arrival · View Booking History · DineBook · Senopati |
| `M15b — Cancel & Refund Confirmation` | `3163` (390×844) | `29470` (390×844) | Cancel Reservation · Table T2 · Indoor (4 seats) · 13 Dec, 19:00–21:00 · Refund Summary · Reason for cancellation (optional) |
| `M16 — Reschedule Date, Time & Table` | `2131` (390×844) | `29200` (390×844) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Reschedule · Thu, 17 Dec ▾ |
| `M16b — Reschedule Floor Map (Indoor)` | `3734` (390×844) | `28396` (390×844) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Reschedule · Thu, 17 Dec ▾ |
| `M16c — Reschedule Floor Map (Outdoor)` | `3781` (390×844) | `28247` (390×844) | Table O3 · Outdoor Patio · 4 Seats · 19:00–21:00 · Reschedule · Thu, 17 Dec ▾ |
| `M16d — Reschedule Floor Map (VIP)` | `3828` (390×844) | `28151` (390×844) | Table V1 · VIP Lounge · 8 Seats · 19:00–21:00 · Reschedule · Thu, 17 Dec ▾ |
| `M17 — Reschedule Confirmed` | `3486` (390×844) | `30207` (390×844) | Booking Rescheduled! · Your reservation schedule and table have been updated. · ✓ · Back to Booking History |
| `M18 — Profile & Account` | `7767` (390×844) | `31115` (390×844) | Profile · Edit · Settings · Dark Mode |
| `M18b — Edit Profile` | `8179` (390×844) | `31254` (390×844) | Edit Profile · Change Photo · Save Changes · RP |
| `M18b2 — Change Profile Photo` | `8292` (390×844) | `31340` (390×844) | Update Profile Photo · JPG or PNG · Max 5 MB · Cancel · Remove Current Photo |
| `M18c — Vouchers & Promos` | `8533` (390×844) | `31013` (390×844) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `M18d — Dietary Preferences` | `8235` (390×844) | `31284` (390×844) | Dietary Preferences · Dietary & Allergies · Additional Kitchen Notes · Less spicy please, allergic to shellfish... |
| `M18e — Help & Branches` | `8262` (390×844) | `31311` (390×844) | Help & Branches · Our Branches · Need Help? · DineBook Senopati |
| `M18f — Reservation & Refund Policy` | `8581` (390×844) | `31581` (390×844) | Reservation & Refund Policy · 1. Table Hold & Deposit · 2. Cancellation & Refund · 3. Reschedule & Late Arrival |
| `Overlay — Date Dropdown` | `10710` (174×202) | `32849` (174×202) | Sat, 19 Dec · ✓ · Sun, 20 Dec · Mon, 21 Dec |
| `Overlay — Month Dropdown` | `10086` (216×197) | `32802` (216×197) | 2026 · ‹ · › · Jan |
| `Overlay — Time Slot Dropdown` | `10722` (174×202) | `32873` (174×202) | 18:00—20:00 · 18:30—20:30 · 19:00—21:00 · ✓ |
| `Overlay — Week Dropdown` | `10096` (120×148) | `32839` (120×148) | Week 1 · Week 2 · Week 3 · ✓ |
| `E1 — Payment Expired (Hold Released)` | `8325` (390×844) | `31430` (390×844) | Table Hold Expired · Choose Another Table |
| `E2 — Payment Failed / Declined` | `8336` (390×844) | `31440` (390×844) | Payment Could Not Be Processed · Retry Payment |
| `E3 — No Available Slots / Fully Booked` | `8347` (390×844) | `31450` (390×844) | No Tables Available · View Nearest Slots |
| `E4 — Empty Menu Search / Filter` | `8358` (390×844) | `31460` (390×844) | No Dishes Found · Reset Filters |
| `E5 — Empty Pre-order Cart` | `8369` (390×844) | `31470` (390×844) | Your Pre-order Cart is Empty · Browse Menu |
| `E6 — Booking Code Not Found` | `8380` (390×844) | `31480` (390×844) | Reservation Not Found · Search Again |
| `E7 — Offline / API Connection Error` | `8391` (390×844) | `31490` (390×844) | Connection Lost · Try Again |
| `S1 — Beranda Skeleton (M1)` | `8454` (390×844) | `31526` (390×844) |  |
| `S1 — Menu Catalog Skeleton` | `8402` (390×844) | — |  |
| `S2 — Floor Map & Time Slot Skeleton` | `8415` (390×844) | — |  |
| `S2 — Full Menu Skeleton (M2)` | `8443` (390×844) | `31500` (390×844) |  |
| `S3 — Booking History Skeleton` | `8424` (390×844) | — |  |
| `S3 — Product Detail Skeleton (M3)` | `8487` (390×844) | `31543` (390×844) |  |
| `S4 — Admin Dashboard Skeleton` | `8433` (390×844) | — |  |
| `S4 — Pre-order Cart Skeleton (M4)` | `8501` (390×844) | `31557` (390×844) |  |
| `S5 — Vouchers & Promos Skeleton (M4b)` | `8514` (390×844) | `31570` (390×844) |  |
| `S6 — Booking History Skeleton (M14)` | `8445` (390×844) | `31517` (390×844) |  |
| `A0 — Staff Portal Login` | `8596` (390×844) | `31596` (390×844) | Staff Portal Login · Email · Password · raka.host@dinebook.id |
| `A1 — Dashboard` | `11093` (390×844) | `31758` (390×844) | Dashboard · Senopati · Sat, 19 Dec · Daily Revenue · Today's Bookings |
| `A2 — Bookings` | `8638` (390×844) | `31655` (390×844) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2b — Bookings (Upcoming)` | `9598` (390×844) | `32119` (390×844) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2c — Bookings (Seated)` | `9738` (390×844) | `32046` (390×844) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2d — Bookings (No-Show)` | `9878` (390×844) | `31872` (390×844) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2e — Bookings (Completed)` | `11810` (390×844) | `31930` (390×844) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2f — Bookings (Cancelled)` | `12230` (390×844) | `31988` (390×844) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A3 — Booking Detail` | `8684` (390×844) | `32192` (390×844) | KITCHEN & DIETARY NOTES · Mark as Seated · Mark No-Show / Cancel & Refund · Booking Detail |
| `A4 — Booking Detail (Seated)` | `11750` (390×844) | `32252` (390×844) | KITCHEN & DIETARY NOTES · Mark as Completed · Booking Detail · Seated |
| `A5 — Walk-in Booking Type` | `11070` (390×844) | `32897` (390×844) | New Walk-in Reservation · Choose how the guest would like to book their table. · ← · Table Deposit |
| `A6 — Walk-in Pre-order Menu` | `10857` (390×844) | `28875` (390×844) | 6 dishes · 6 items · Rp 690.000 · View Cart |
| `A7 — Walk-in Pre-order Cart` | `10955` (390×844) | `28554` (390×844) | + Add more · Total · Rp 586.500 · Pre-order Cart |
| `A7b — Select Voucher / Promo` | `11874` (390×844) | `30965` (390×844) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `A8 — Walk-in Reservation` | `8705` (390×844) | `32310` (390×844) | Walk-in Reservation · Table T2 (Indoor) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A8b — Walk-in Reservation (Outdoor)` | `10542` (390×844) | `32440` (390×844) | Walk-in Reservation · Table O3 (Outdoor) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A8c — Walk-in Reservation (VIP)` | `10604` (390×844) | `32375` (390×844) | Walk-in Reservation · Table V1 (VIP) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A9 — Midtrans Select Payment` | `11365` (390×844) | `29613` (390×844) | Choose Payment Method · Rp 50.000 · ▼ · Continue to BCA Virtual Account |
| `A9b — Midtrans Select Payment (E-Wallet & QRIS)` | `11506` (390×844) | `29867` (390×844) | Choose Payment Method · Rp 50.000 · ▼ · Continue to GoPay |
| `A9c — Midtrans Select Payment (PayLater)` | `11459` (390×844) | `29754` (390×844) | Choose Payment Method · Rp 50.000 · ▼ · Continue to Akulaku |
| `A10 — Midtrans Payment (Virtual Account)` | `11572` (390×844) | `29971` (390×844) | Rp 50.000 · Complete payment within · Virtual Account Number · Account Name: DineBook Midtrans Escrow |
| `A10b — Midtrans Payment (QRIS)` | `11648` (390×844) | `30123` (390×844) | Rp 50.000 · Complete payment within · Scan QRIS Code · NMID: ID1020030040050 · DineBook Resto |
| `A10c — Midtrans Payment (PayLater)` | `11610` (390×844) | `30047` (390×844) | Rp 50.000 · Complete payment within · PayLater Account · Tenor: Pay in 30 days or 3x–12x installments |
| `A11 — Payment Confirmed` | `11686` (390×844) | `30184` (390×844) | Payment Confirmed! · Back to Home · ✓ · View E-Ticket & Receipt |
| `A12 — QR Ticket Scanner` | `8799` (390×844) | `32505` (390×844) | Guest Check-In (QR Scan) · Point camera at guest E-Ticket QR code |
| `A13 — Menu & Stock List` | `8830` (390×844) | `32528` (390×844) | Menu Manager · Search dish name or category... · All (6) · Wagyu |
| `A14 — Edit Menu Item` | `8863` (390×844) | `32615` (390×844) | Edit Menu Item · Save Changes · Dish Photo · Square 1:1 · JPG, PNG or WebP |
| `A14b — Upload Dish Photo` | `12047` (390×844) | `31400` (390×844) | Upload Dish Photo · Square 1:1 · JPG, PNG or WebP · Cancel · Remove Current Photo |
| `A15 — Add Menu Item` | `11994` (390×844) | `32727` (390×844) | Add Menu Item · Create Menu Item · Dish Photo · Square 1:1 · JPG, PNG or WebP |
| `A16 — Staff Profile & Settings` | `8613` (390×844) | `31606` (390×844) | Profile · Raka Pratama · Host (STF-014) · raka.host@dinebook.id · Dark Mode |
| `A16b — Change Profile Photo` | `12077` (390×844) | `31370` (390×844) | Update Profile Photo · JPG or PNG · Max 5 MB · Cancel · Remove Current Photo |
| `A17 — Vouchers & Promos Control` | `8881` (390×844) | `32780` (390×844) | Vouchers & Promos · DINE15 · 15% Off Pre-Order · Min. Rp 200.000 · Valid 31 Dec · Active · WEEKEND50 · Rp 50.000 Off |
| `A18 — Create / Edit Voucher` | `12107` (390×844) | `32668` (390×844) | Create / Edit Voucher · Save Voucher · Voucher Code · Active Status |
| `Admin Overlay — Applies To` | `12334` (159×126) | `32919` (159×126) | Pre-order Menu · Table Deposit · All Bookings |
| `Admin Overlay — Date Dropdown` | `11299` (174×202) | `32861` (174×202) | Sat, 19 Dec · ✓ · Sun, 20 Dec · Mon, 21 Dec |
| `Admin Overlay — Discount Type` | `12329` (159×88) | `32914` (159×88) | Percentage (%) · Fixed Amount (Rp) |
| `Admin Overlay — Table Dropdown` | `11323` (358×264) | `30873` (358×264) | Table T1 · Indoor (2 seats) · Table T2 · Indoor (4 seats) · Table V1 · VIP Round (6 seats) · Table O3 · Outdoor (4 seats) |
| `Admin Overlay — Target Guest` | `12341` (159×126) | `32926` (159×126) | All Guests · New Guests Only · Returning / VIP |
| `Admin Overlay — Time Slot Dropdown` | `11311` (174×202) | `32885` (174×202) | 18:00—20:00 · 18:30—20:30 · 19:00—21:00 · ✓ |
| `Admin Overlay — Valid Until` | `12348` (159×164) | `32933` (159×164) | 31 Dec 2026 · 31 Jan 2027 · 28 Feb 2027 · No Expiry |
| `AE1 — Invalid / Used QR Ticket` | `12358` (390×844) | `32943` (390×844) | Ticket Already Used · Search manually in Bookings · Scan Another Ticket |
| `AE2 — Empty Bookings / No Results` | `12368` (390×844) | `32951` (390×844) | No Bookings Found · Reset filters · + Add Walk-in Reservation |
| `AE3 — Walk-in Payment Failed` | `12378` (390×844) | `32959` (390×844) | Payment Not Completed · Change payment method · Retry Payment |
| `AE4 — Connection / Server Error` | `12388` (390×844) | `32967` (390×844) | Connection Lost · Try Again |
| `AE5 — Session Expired` | `12396` (390×844) | `32974` (390×844) | Session Expired · Sign In Again |
| `AS1 — Dashboard Skeleton` | `12405` (390×844) | `32982` (390×844) |  |
| `AS2 — Bookings List Skeleton` | `12418` (390×844) | `32995` (390×844) |  |
| `AS3 — Booking Detail Skeleton` | `12446` (390×844) | `33023` (390×844) |  |
| `AS4 — Walk-in Pre-order Menu Skeleton` | `12534` (390×844) | `33078` (390×844) |  |
| `AS5 — Walk-in Pre-order Cart Skeleton` | `12575` (390×844) | `33119` (390×844) |  |
| `AS6 — Select Voucher Skeleton` | `12603` (390×844) | `33147` (390×844) |  |
| `AS7 — Menu & Stock List Skeleton` | `12465` (390×844) | `33042` (390×844) |  |
| `AS8 — Edit Menu Item Skeleton` | `12631` (390×844) | `33175` (390×844) |  |

