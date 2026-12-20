# Phase 6 Result — Tablet Screens (`06 - Tablet (768px)`)

> **Design Source**: [dinebook.figcraft](../../../.figcraft/dinebook.figcraft) · Page `06 - Tablet (768px)` (Page ID `12667`)
> **Verified Audit**: **264 total frames** (**132 Light Mode** on left + **132 Warm Espresso Dark Mode** on right · **132 unique screen names**) · **1,162 live prototype interactions** · **Strict Client / Admin flow isolation verified**

---

## 1. Implemented Tablet Specifications (`768px`, Light & Dark)
- **Global Margin & Top Rhythm**: Uniform **`40px` left/right margin** (`688px` usable width) and **`32px` top padding** across all 264 Tablet screens; unnecessary horizontal hairline dividers removed.
- **Navigation Shell**: Centered Floating Bottom Nav (`480 × 58px` pill) for Client (3 tabs) & Admin (5 tabs); full-width sub-screen headers (`Back Arrow + Page Title`, `40px` L/R).
- **2-Column Grids (`688px`)**:
  - `M2–M2f`, `A6` (Menu Catalog), `M4`, `A7` (Pre-order Cart items grid + bottom summary), `M4b`, `M18c`, `A7b`, `A17` (Vouchers), `M14–M14d`, `A2–A2f` (Bookings), `A13` (Menu & Stock List).
- **2-Column Admin Forms (`A14`, `A15` — IDs `17756, 38350, 17868, 38462`)**:
  - `688px` (`x=40`): Left `Photo Card` (`240px` vertical with `208 × 208px` preview) + Right `Right Form Column` (`428px`, `Basic Info Card` + `Details Card`) + right-aligned `Save CTA` (`220 × 46px`).
- **Walk-in Reservation Bottom Bar (`A8`, `A8b`, `A8c`)**:
  - Horizontal `spaceBetween` (`padding: [16, 40, 24, 40], y=936`): stacked `Summary Row` on left + `220 × 48px` `Confirm Reservation` CTA on right (matching Laptop).
- **Reschedule (`M16–M16d`) & Overlays**:
  - Standardized horizontal `spaceBetween` sticky bar with `M2 Selected Info` on left and `"Reschedule"` (`136 × 44px`) CTA on right across all 4 Light + 4 Dark screens; compact Calendar Date Picker overlay wired to Date dropdown; redundant top-right date button deleted; dropdown popups anchored directly under triggers.
- **Tablet Skeleton Parity (`S1–S6`, `AS1–AS8`)**:
  - `S4` & `AS5`: 2-column cart grid + bottom section skeleton.
  - `S5` & `AS6`: 2-column voucher grid (`AS6` matches Admin `A17` without promo input or extra section label).
  - `AS2`, `AS4` (4 cards), `AS7`: 2-column grids; `AS3`: `540px` centered cards + `320 × 48px` CTA; `AS8`: 2-column Edit Menu Item layout.

---

## 2. Exhaustive Tablet Screen Catalog (All 132 Unique Screens · Light & Dark Node IDs)

| Screen Name | Light ID (`w×h`) | Dark ID (`w×h`) | Key On-Screen Elements / Copy |
| :--- | :--- | :--- | :--- |
| `M0 — Splash & Loading Screen` | `14364` (768×1024) | `34899` (768×1024) |  |
| `M1 — Landing & Hero` | `12670` (768×1024) | `33205` (768×1024) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M1c — Area Dropdown Overlay` | `15959` (720×180) | `36590` (720×180) | Indoor Dining (2 seats) · Indoor Dining (4 seats) · Outdoor Terrace (4 seats) · VIP Lounge (6 seats) |
| `M1d — Landing (Indoor 4 Seats)` | `13066` (768×1024) | `33601` (768×1024) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M1e — Landing (Outdoor Selected)` | `12934` (768×1024) | `33469` (768×1024) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M1f — Landing (VIP Selected)` | `12802` (768×1024) | `33337` (768×1024) | Reserve Your Table in Seconds · Signature Menu · View All → · ★ 4.9 · Senopati, Jakarta |
| `M2 — Full Menu Catalog` | `13884` (768×1024) | `34419` (768×1024) | 6 dishes · Full Menu · Search menu, wagyu, dessert... · All |
| `M2b — Menu Catalog (Wagyu)` | `14245` (768×1024) | `34780` (768×1024) | 2 dishes · Full Menu · Search menu, wagyu, dessert... · All |
| `M2c — Menu Catalog (Seafood)` | `14199` (768×1024) | `34734` (768×1024) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2d — Menu Catalog (Dessert)` | `14153` (768×1024) | `34688` (768×1024) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2e — Menu Catalog (Drinks)` | `14107` (768×1024) | `34642` (768×1024) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2f — Menu Catalog (Snack)` | `14061` (768×1024) | `34596` (768×1024) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M3 — Menu Item Detail (Truffle Wagyu Don)` | `14371` (768×1024) | `34906` (768×1024) | Dish Details · Truffle Wagyu Don · Rp 185.000 · Description |
| `M3b — Menu Item Detail (Crispy Salmon Mentai)` | `14536` (768×1024) | `35148` (768×1024) | Dish Details · Crispy Salmon Mentai · Rp 145.000 · Description |
| `M3c — Menu Item Detail (Wagyu Tataki)` | `14503` (768×1024) | `35100` (768×1024) | Dish Details · Wagyu Tataki · Rp 165.000 · Description |
| `M3d — Menu Item Detail (Matcha Tiramisu)` | `14470` (768×1024) | `35052` (768×1024) | Dish Details · Matcha Tiramisu · Rp 75.000 · Description |
| `M3e — Menu Item Detail (Burnt Basque Cheesecake)` | `14437` (768×1024) | `35004` (768×1024) | Dish Details · Burnt Basque Cheesecake · Rp 75.000 · Description |
| `M3f — Menu Item Detail (Crispy Truffle Fries)` | `14404` (768×1024) | `34956` (768×1024) | Dish Details · Crispy Truffle Fries · Rp 65.000 · Description |
| `M4 — Pre-order Cart` | `13539` (768×1024) | `34074` (768×1024) | + Add more · Total · Rp 586.500 · Pre-order Cart |
| `M4b — Select Voucher / Promo` | `15986` (768×1024) | `36617` (768×1024) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `M4c — Kitchen & Dietary Notes` | `16034` (768×1024) | `36666` (768×1024) | Kitchen & Dietary Notes · Quick Requests · Special Instructions · Save Notes |
| `M5 — Floor Map (Indoor)` | `13390` (768×1024) | `33925` (768×1024) | Table T2 · Indoor · 2 Seats · 19:00–21:00 · Select Table · Date |
| `M5b — Floor Map (Indoor 4 seats)` | `13443` (768×1024) | `33978` (768×1024) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Select Table · Date |
| `M5c — Floor Map (Outdoor)` | `13294` (768×1024) | `33829` (768×1024) | Table O3 · Outdoor Patio · 4 Seats · 19:00–21:00 · Select Table · Date |
| `M5d — Floor Map (VIP)` | `13198` (768×1024) | `33733` (768×1024) | Table V1 · VIP Lounge · 8 Seats · 19:00–21:00 · Select Table · Date |
| `M5e — Indoor Table Dropdown Overlay` | `15968` (720×96) | `36599` (720×96) | Table T2 · Indoor (2 seats) · Table T2 · Indoor (4 seats) |
| `M5f — Select Date Bottom Sheet` | `16161` (324×387) | `36795` (324×387) | Select Date · ‹ · December 2026 · › |
| `M6 — Table Deposit Required (Rp 50.000)` | `13769` (768×1024) | `34304` (768×1024) | Deposit Due · Rp 50.000 · Table Deposit · Thu, 17 Dec · 19:00–21:00 · 2 Guests |
| `M7 — Customer Login` | `15329` (768×1024) | `35956` (768×1024) | Sign in to DineBook · Email or WhatsApp Number · Sign In · Don't have an account? Sign Up |
| `M7b — Customer Sign Up` | `15419` (768×1024) | `36046` (768×1024) | Create Account · Save your bookings and manage reservations anytime. · Full Name · WhatsApp Number |
| `M7c — Reset Password` | `15513` (768×1024) | `36140` (768×1024) | Reset Password · Email or WhatsApp Number · Send OTP Code · Back to Sign In |
| `M8 — OTP Verification` | `15687` (768×1024) | `36314` (768×1024) | Enter OTP Code · Resend OTP in 00:45 · Verify & Continue · 4 |
| `M9 — Create New Password` | `15598` (768×1024) | `36225` (768×1024) | Create New Password · New Password · Confirm New Password · Save New Password |
| `M10 — Midtrans Select Payment` | `14619` (768×1024) | `35246` (768×1024) | Choose Payment Method · Rp 50.000 · ▼ · Continue to BCA Virtual Account |
| `M10b — Midtrans Select Payment (E-Wallet & QRIS)` | `14901` (768×1024) | `35528` (768×1024) | Choose Payment Method · Rp 50.000 · ▼ · Continue to GoPay |
| `M10c — Midtrans Select Payment (PayLater)` | `14807` (768×1024) | `35434` (768×1024) | Choose Payment Method · Rp 50.000 · ▼ · Continue to Akulaku |
| `M11 — Midtrans Payment (Virtual Account)` | `15033` (768×1024) | `35660` (768×1024) | Rp 50.000 · Complete payment within · Virtual Account Number · Account Name: DineBook Midtrans Escrow |
| `M11b — Midtrans Payment (QRIS)` | `15185` (768×1024) | `35812` (768×1024) | Rp 50.000 · Complete payment within · Scan QRIS Code · NMID: ID1020030040050 · DineBook Resto |
| `M11c — Midtrans Payment (PayLater)` | `15109` (768×1024) | `35736` (768×1024) | Rp 50.000 · Complete payment within · PayLater Account · Tenor: Pay in 30 days or 3x–12x installments |
| `M12 — Payment Confirmed` | `15261` (768×1024) | `35888` (768×1024) | Payment Confirmed! · Back to Home · ✓ · View E-Ticket & Receipt |
| `M13 — Customer Lookup & E-Receipt` | `13810` (768×1024) | `34345` (768×1024) | E-Ticket & Receipt · Show this QR to our host upon arrival · View Booking History · DineBook · Senopati |
| `M14 — Booking History` | `15742` (768×1024) | `36369` (768×1024) | 3 bookings · Booking History · All · Upcoming |
| `M14b — Booking History (Upcoming)` | `15911` (768×1024) | `36541` (768×1024) | 1 upcoming · Booking History · All · Upcoming |
| `M14c — Booking History (Completed)` | `15866` (768×1024) | `36495` (768×1024) | 1 completed · Booking History · All · Upcoming |
| `M14d — Booking History (Cancelled)` | `15821` (768×1024) | `36449` (768×1024) | 1 cancelled · Booking History · All · Upcoming |
| `M14e — Empty Booking History` | `14354` (768×1024) | `34889` (768×1024) | No Reservations Yet |
| `M15 — Booking Detail / E-Ticket (Rescheduled)` | `13847` (768×1024) | `34382` (768×1024) | E-Ticket & Receipt · Show this QR to our host upon arrival · View Booking History · DineBook · Senopati |
| `M15b — Cancel & Refund Confirmation` | `14570` (768×1024) | `35197` (768×1024) | Cancel Reservation · Table T2 · Indoor (4 seats) · 13 Dec, 19:00–21:00 · Refund Summary · Reason for cancellation (optional) |
| `M16 — Reschedule Date, Time & Table` | `14300` (768×1024) | `34835` (768×1024) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Reschedule · Rescheduling DB-2026-8412 · Free change, no extra fee. |
| `M16b — Reschedule Floor Map (Indoor)` | `13496` (768×1024) | `34031` (768×1024) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Reschedule · Date |
| `M16c — Reschedule Floor Map (Outdoor)` | `13347` (768×1024) | `33882` (768×1024) | Table O3 · Outdoor Patio · 4 Seats · 19:00–21:00 · Reschedule · Date |
| `M16d — Reschedule Floor Map (VIP)` | `13251` (768×1024) | `33786` (768×1024) | Table V1 · VIP Lounge · 8 Seats · 19:00–21:00 · Reschedule · Date |
| `M16e — Table Dropdown Overlay` | `47288` (720×96) | `47358` (720×96) | Table T2 · Indoor (2 seats) · Table T2 · Indoor (4 seats) |
| `M16f — Select Date Bottom Sheet` | `47293` (324×387) | `47363` (324×387) | Select Date · ‹ · December 2026 · › |
| `M16g — Time Slot Dropdown` | `47346` (340×202) | `47416` (340×202) | 18:00—20:00 · 18:30—20:30 · 19:00—21:00 · ✓ |
| `M17 — Reschedule Confirmed` | `15307` (768×1024) | `35934` (768×1024) | Booking Rescheduled! · Your reservation schedule and table have been updated. · ✓ · Back to Booking History |
| `M18 — Profile & Account` | `16215` (768×1024) | `36849` (768×1024) | Profile · Edit · Settings · Dark Mode |
| `M18b — Edit Profile` | `16354` (768×1024) | `36988` (768×1024) | Edit Profile · Change Photo · Save Changes · RP |
| `M18b2 — Change Profile Photo` | `16440` (768×1024) | `37074` (768×1024) | Update Profile Photo · JPG or PNG · Max 5 MB · Cancel · Remove Current Photo |
| `M18c — Vouchers & Promos` | `16113` (768×1024) | `36746` (768×1024) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `M18d — Dietary Preferences` | `16384` (768×1024) | `37018` (768×1024) | Dietary Preferences · Dietary & Allergies · Additional Kitchen Notes · Less spicy please, allergic to shellfish... |
| `M18e — Help & Branches` | `16411` (768×1024) | `37045` (768×1024) | Help & Branches · Our Branches · Need Help? · DineBook Senopati |
| `M18f — Reservation & Refund Policy` | `16722` (768×1024) | `37315` (768×1024) | Reservation & Refund Policy · 1. Table Hold & Deposit · 2. Cancellation & Refund · 3. Reschedule & Late Arrival |
| `Overlay — Month Dropdown` | `17943` (216×197) | `38537` (216×197) | 2026 · ‹ · › · Jan |
| `Overlay — Time Slot Dropdown` | `18014` (340×202) | `38608` (340×202) | 18:00—20:00 · 18:30—20:30 · 19:00—21:00 · ✓ |
| `Overlay — Week Dropdown` | `17980` (120×148) | `38574` (120×148) | Week 1 · Week 2 · Week 3 · ✓ |
| `E1 — Payment Expired (Hold Released)` | `16530` (768×1024) | `37164` (768×1024) | Table Hold Expired · Choose Another Table |
| `E2 — Payment Failed / Declined` | `16540` (768×1024) | `37174` (768×1024) | Payment Could Not Be Processed · Retry Payment |
| `E3 — No Available Slots / Fully Booked` | `16550` (768×1024) | `37184` (768×1024) | No Tables Available · View Nearest Slots |
| `E4 — Empty Menu Search / Filter` | `16560` (768×1024) | `37194` (768×1024) | No Dishes Found · Reset Filters |
| `E5 — Empty Pre-order Cart` | `16570` (768×1024) | `37204` (768×1024) | Your Pre-order Cart is Empty · Browse Menu |
| `E6 — Booking Code Not Found` | `16580` (768×1024) | `37214` (768×1024) | Reservation Not Found · Search Again |
| `E7 — Offline / API Connection Error` | `16590` (768×1024) | `37224` (768×1024) | Connection Lost · Try Again |
| `S1 — Beranda Skeleton (M1)` | `16667` (768×1024) | `37260` (768×1024) |  |
| `S2 — Full Menu Skeleton (M2)` | `16641` (768×1024) | `37234` (768×1024) |  |
| `S3 — Product Detail Skeleton (M3)` | `16684` (768×1024) | `37277` (768×1024) |  |
| `S4 — Pre-order Cart Skeleton (M4)` | `16698` (768×1024) | `37291` (768×1024) |  |
| `S5 — Vouchers & Promos Skeleton (M4b)` | `16711` (768×1024) | `37304` (768×1024) |  |
| `S6 — Booking History Skeleton (M14)` | `16658` (768×1024) | `37251` (768×1024) |  |
| `A0 — Staff Portal Login` | `16737` (768×1024) | `37330` (768×1024) | Staff Portal Login · Email · Password · raka.host@dinebook.id |
| `A1 — Dashboard` | `16899` (768×1024) | `37492` (768×1024) | Dashboard · Senopati · Sat, 19 Dec · Daily Revenue · Today's Bookings |
| `A2 — Bookings` | `16796` (768×1024) | `37389` (768×1024) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2b — Bookings (Upcoming)` | `17260` (768×1024) | `37853` (768×1024) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2c — Bookings (Seated)` | `17187` (768×1024) | `37780` (768×1024) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2d — Bookings (No-Show)` | `17013` (768×1024) | `37606` (768×1024) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2e — Bookings (Completed)` | `17071` (768×1024) | `37664` (768×1024) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2f — Bookings (Cancelled)` | `17129` (768×1024) | `37722` (768×1024) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A3 — Booking Detail` | `17333` (768×1024) | `37926` (768×1024) | KITCHEN & DIETARY NOTES · Mark as Seated · Mark No-Show / Cancel & Refund · Booking Detail |
| `A4 — Booking Detail (Seated)` | `17393` (768×1024) | `37986` (768×1024) | KITCHEN & DIETARY NOTES · Mark as Completed · Booking Detail · Seated |
| `A5 — Walk-in Booking Type` | `18038` (768×1024) | `38632` (768×1024) | New Walk-in Reservation · Choose how the guest would like to book their table. · ← · Table Deposit |
| `A6 — Walk-in Pre-order Menu` | `13975` (768×1024) | `34510` (768×1024) | 6 dishes · 6 items · Rp 690.000 · View Cart |
| `A7 — Walk-in Pre-order Cart` | `13654` (768×1024) | `34189` (768×1024) | + Add more · Total · Rp 586.500 · Pre-order Cart |
| `A7b — Select Voucher / Promo` | `16065` (768×1024) | `36697` (768×1024) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `A8 — Walk-in Reservation` | `17451` (768×1024) | `38044` (768×1024) | Walk-in Reservation · Table T2 (Indoor) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A8b — Walk-in Reservation (Outdoor)` | `17581` (768×1024) | `38174` (768×1024) | Walk-in Reservation · Table O3 (Outdoor) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A8c — Walk-in Reservation (VIP)` | `17516` (768×1024) | `38109` (768×1024) | Walk-in Reservation · Table V1 (VIP) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A9 — Midtrans Select Payment` | `14713` (768×1024) | `35340` (768×1024) | Choose Payment Method · Rp 50.000 · ▼ · Continue to BCA Virtual Account |
| `A9b — Midtrans Select Payment (E-Wallet & QRIS)` | `14967` (768×1024) | `35594` (768×1024) | Choose Payment Method · Rp 50.000 · ▼ · Continue to GoPay |
| `A9c — Midtrans Select Payment (PayLater)` | `14854` (768×1024) | `35481` (768×1024) | Choose Payment Method · Rp 50.000 · ▼ · Continue to Akulaku |
| `A10 — Midtrans Payment (Virtual Account)` | `15071` (768×1024) | `35698` (768×1024) | Rp 50.000 · Complete payment within · Virtual Account Number · Account Name: DineBook Midtrans Escrow |
| `A10b — Midtrans Payment (QRIS)` | `15223` (768×1024) | `35850` (768×1024) | Rp 50.000 · Complete payment within · Scan QRIS Code · NMID: ID1020030040050 · DineBook Resto |
| `A10c — Midtrans Payment (PayLater)` | `15147` (768×1024) | `35774` (768×1024) | Rp 50.000 · Complete payment within · PayLater Account · Tenor: Pay in 30 days or 3x–12x installments |
| `A11 — Payment Confirmed` | `15284` (768×1024) | `35911` (768×1024) | Payment Confirmed! · Back to Home · ✓ · View E-Ticket & Receipt |
| `A12 — QR Ticket Scanner` | `17646` (768×1024) | `38239` (768×1024) | Guest Check-In (QR Scan) · Point camera at guest E-Ticket QR code |
| `A13 — Menu & Stock List` | `17669` (768×1024) | `38262` (768×1024) | Menu Manager · Search dish name or category... · All (6) · Wagyu |
| `A14 — Edit Menu Item` | `17756` (768×1024) | `38350` (768×1024) | Edit Menu Item · Save Changes · Dish Photo · Square 1:1 · JPG, PNG or WebP |
| `A14b — Upload Dish Photo` | `16500` (768×1024) | `37134` (768×1024) | Upload Dish Photo · Square 1:1 · JPG, PNG or WebP · Cancel · Remove Current Photo |
| `A15 — Add Menu Item` | `17868` (768×1024) | `38462` (768×1024) | Add Menu Item · Create Menu Item · Dish Photo · Square 1:1 · JPG, PNG or WebP |
| `A16 — Staff Profile & Settings` | `16747` (768×1024) | `37340` (768×1024) | Profile · Raka Pratama · Host (STF-014) · raka.host@dinebook.id · Dark Mode |
| `A16b — Change Profile Photo` | `16470` (768×1024) | `37104` (768×1024) | Update Profile Photo · JPG or PNG · Max 5 MB · Cancel · Remove Current Photo |
| `A17 — Vouchers & Promos Control` | `17921` (768×1024) | `38515` (768×1024) | Vouchers & Promos · DINE15 · 15% Off Pre-Order · Min. Rp 200.000 · Valid 31 Dec · Active · WEEKEND50 · Rp 50.000 Off |
| `A18 — Create / Edit Voucher` | `17809` (768×1024) | `38403` (768×1024) | Create / Edit Voucher · Save Voucher · Voucher Code · Active Status |
| `Admin Overlay — Applies To` | `18060` (260×126) | `38655` (260×126) | Pre-order Menu · Table Deposit · All Bookings |
| `Admin Overlay — Discount Type` | `18055` (260×88) | `38650` (260×88) | Percentage (%) · Fixed Amount (Rp) |
| `Admin Overlay — Select Date Calendar` | `47534` (324×387) | `47587` (324×387) | Select Date · ‹ · December 2026 · › |
| `Admin Overlay — Table Dropdown` | `15973` (688×264) | `36604` (688×264) | Table T1 · Indoor (2 seats) · Table T2 · Indoor (4 seats) · Table V1 · VIP Round (6 seats) · Table O3 · Outdoor (4 seats) |
| `Admin Overlay — Target Guest` | `18067` (260×126) | `38662` (260×126) | All Guests · New Guests Only · Returning / VIP |
| `Admin Overlay — Time Slot Dropdown` | `18026` (340×202) | `38620` (340×202) | 18:00—20:00 · 18:30—20:30 · 19:00—21:00 · ✓ |
| `Admin Overlay — Valid Until` | `18074` (260×164) | `38669` (260×164) | 31 Dec 2026 · 31 Jan 2027 · 28 Feb 2027 · No Expiry |
| `AE1 — Invalid / Used QR Ticket` | `18084` (768×1024) | `38679` (768×1024) | Ticket Already Used · Search manually in Bookings · Scan Another Ticket |
| `AE2 — Empty Bookings / No Results` | `18092` (768×1024) | `38687` (768×1024) | No Bookings Found · Reset filters · + Add Walk-in Reservation |
| `AE3 — Walk-in Payment Failed` | `18100` (768×1024) | `38695` (768×1024) | Payment Not Completed · Change payment method · Retry Payment |
| `AE4 — Connection / Server Error` | `18108` (768×1024) | `38703` (768×1024) | Connection Lost · Try Again |
| `AE5 — Session Expired` | `18115` (768×1024) | `38710` (768×1024) | Session Expired · Sign In Again |
| `AS1 — Dashboard Skeleton` | `18123` (768×1024) | `38718` (768×1024) |  |
| `AS2 — Bookings List Skeleton` | `18136` (768×1024) | `38731` (768×1024) |  |
| `AS3 — Booking Detail Skeleton` | `18164` (768×1024) | `38759` (768×1024) |  |
| `AS4 — Walk-in Pre-order Menu Skeleton` | `18219` (768×1024) | `38814` (768×1024) |  |
| `AS5 — Walk-in Pre-order Cart Skeleton` | `18260` (768×1024) | `38855` (768×1024) |  |
| `AS6 — Select Voucher Skeleton` | `18288` (768×1024) | `38883` (768×1024) |  |
| `AS7 — Menu & Stock List Skeleton` | `18183` (768×1024) | `38778` (768×1024) |  |
| `AS8 — Edit Menu Item Skeleton` | `18316` (768×1024) | `38911` (768×1024) |  |
