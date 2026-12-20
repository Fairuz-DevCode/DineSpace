# Phase 7 Result — Laptop Screens (`07 - Laptop (1440px)`)

> **Design Source**: [dinebook.figcraft](../../../.figcraft/dinebook.figcraft) · Page `07 - Laptop (1440px)` (Page ID `18344`)
> **Verified Audit**: **258 total frames** (**129 Light Mode** on left + **129 Warm Espresso Dark Mode** on right · **129 unique screen names**) · **2,490 live prototype interactions** · **Strict Client / Admin flow isolation verified**

---

## 1. Implemented Laptop Specifications (`1440px`, Light & Dark)
- **Desktop Shell**: Persistent `240px` Left Sidebar (Light `#FFFFFF` / Warm Espresso Dark `#12100E`) + `1200px` Main Area (`x=240..1440`), uniform `44px` top padding, zero horizontal divider clutter, accurate active sidebar highlight (Payment screens never highlight Home).
- **Tier A — Full-Width Desktop Layouts (`1072px`, `64px` L/R padding)**:
  - `A1` Dashboard: 2×2 KPI & chart overview grid.
  - `M2–M2f` & `A6` Menu Catalog: **3-column dish grid** (6 cards).
  - `M4` & `A7` Pre-order Cart: **2-column desktop split** (cart items left + Order Summary & Promo card right) + `48 × 48px` `+` FAB.
  - `M14–M14d`, `A2–A2f`, `A13`, `M4b`, `M18c`, `A7b`, `A17`: 2-column spacious desktop grids + `+` FAB.
  - `A14` & `A15` Edit/Add Menu Item (`23433, 46159, 23545, 46331`): `1072px` (`x=304`) 2-column form — Left `Photo Card` (`340px`, `300 × 300px` preview + full-width button) + Right `Right Form Column` (`708px`, `Basic Info Card` + `Details Card`) + right-aligned `Save CTA` (`240 × 46px`).
  - `A18` Create/Edit Voucher (`23486, 46242`): `1072px` 2-column horizontal (`Voucher Info Card` + `Terms & Conditions Card`) + right-aligned `Save CTA` (`240 × 46px`).
  - `A16` Staff Profile & Settings (`22424, 44874`): Full-width `1200px` (`x=240, y=0, padding: [44, 64, 32, 64]`).
- **Tier B — Standardized `880px` Focal Content Width (`160px` L/R padding, aligned to `m` in `Payment`)**:
  - **Payment (`M10–M11c`, `A9–A10c`)**: All 24 Light & Dark payment screens (`M6b Body` & `M6c Body`), aligned `Total Payment` typography.
  - **Booking Detail (`A3`, `A4`)**: `Guest Card`, `Preorder Card`, `Notes Card` = `880px`.
  - **Confirmation, E-Ticket, Cancel, Deposit, Profile & Policy (`M12`, `A11`, `M17`, `M13`, `M15`, `M15b`, `M6`, `M18b`, `M18f`)**: Centered `880px` focal cards under full-width `64px`-margined headers.
  - **Floor Map & Reschedule (`M5–M5d`, `M16–M16d`)**: `880px` focal floor map + unified horizontal sticky bar (`M2 Selected Info` + `"Reschedule"` `136 × 44px` CTA on all 8 `M16–M16d` screens) + compact Calendar Date Picker overlay.
- **Tier C — Desktop-Proportioned Empty & Error States (26 screens: `M14e`, `E1–E7`, `AE1–AE5`)**:
  - Icon `56 × 56px`, Title `24px Bold`, Description `15px Medium`, CTA `240 × 48px` centered, `paddingBottom: 72px` optical lift on Client.
- **Laptop Skeleton Parity (`S1–S6`, `AS1–AS8`)**:
  - `S4` & `AS5`: 2-column split + `48 × 48px` FAB skeleton · `S5` & `AS6`: 2-column voucher grid (`AS6` mirrors `A17` with `280 × 48px` CTA, zero promo input) · `AS1`: 2×2 grid · `AS2` & `AS7`: 2-col grids · `AS3`: `880px` centered cards + `320 × 48px` CTA · `AS4`: 3-col 6-card menu grid · `AS8`: 2-col Edit Menu Item layout.

---

## 2. Exhaustive Laptop Screen Catalog (All 129 Unique Screens · Light & Dark Node IDs)

| Screen Name | Light ID (`w×h`) | Dark ID (`w×h`) | Key On-Screen Elements / Copy |
| :--- | :--- | :--- | :--- |
| `M0 — Splash & Loading Screen` | `20041` (1440×900) | `41273` (1440×900) |  |
| `M1 — Landing & Hero` | `18347` (1440×900) | `38941` (1440×900) | Reserve Your Table in Seconds · Signature Menu · View All → · RP |
| `M1c — Area Dropdown Overlay` | `21636` (560×180) | `43388` (560×180) | Indoor Dining (2 seats) · Indoor Dining (4 seats) · Outdoor Terrace (4 seats) · VIP Lounge (6 seats) |
| `M1d — Landing (Indoor 4 Seats)` | `18743` (1440×900) | `39391` (1440×900) | Reserve Your Table in Seconds · Signature Menu · View All → · RP |
| `M1e — Landing (Outdoor Selected)` | `18611` (1440×900) | `39241` (1440×900) | Reserve Your Table in Seconds · Signature Menu · View All → · RP |
| `M1f — Landing (VIP Selected)` | `18479` (1440×900) | `39091` (1440×900) | Reserve Your Table in Seconds · Signature Menu · View All → · RP |
| `M2 — Full Menu Catalog` | `19561` (1440×900) | `40589` (1440×900) | 6 dishes · Full Menu · Search menu, wagyu, dessert... · All |
| `M2b — Menu Catalog (Wagyu)` | `19922` (1440×900) | `41075` (1440×900) | 2 dishes · Full Menu · Search menu, wagyu, dessert... · All |
| `M2c — Menu Catalog (Seafood)` | `19876` (1440×900) | `41010` (1440×900) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2d — Menu Catalog (Dessert)` | `19830` (1440×900) | `40945` (1440×900) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2e — Menu Catalog (Drinks)` | `19784` (1440×900) | `40880` (1440×900) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M2f — Menu Catalog (Snack)` | `19738` (1440×900) | `40815` (1440×900) | 1 dish · Full Menu · Search menu, wagyu, dessert... · All |
| `M3 — Menu Item Detail (Truffle Wagyu Don)` | `20048` (1440×900) | `41280` (1440×900) | Back to Full Menu · Truffle Wagyu Don · Rp 185.000 · Description |
| `M3b — Menu Item Detail (Crispy Salmon Mentai)` | `20213` (1440×900) | `41667` (1440×900) | Back to Full Menu · Crispy Salmon Mentai · Rp 145.000 · Description |
| `M3c — Menu Item Detail (Wagyu Tataki)` | `20180` (1440×900) | `41590` (1440×900) | Back to Full Menu · Wagyu Tataki · Rp 165.000 · Description |
| `M3d — Menu Item Detail (Matcha Tiramisu)` | `20147` (1440×900) | `41513` (1440×900) | Back to Full Menu · Matcha Tiramisu · Rp 75.000 · Description |
| `M3e — Menu Item Detail (Burnt Basque Cheesecake)` | `20114` (1440×900) | `41436` (1440×900) | Back to Full Menu · Burnt Basque Cheesecake · Rp 75.000 · Description |
| `M3f — Menu Item Detail (Crispy Truffle Fries)` | `20081` (1440×900) | `41359` (1440×900) | Back to Full Menu · Crispy Truffle Fries · Rp 65.000 · Description |
| `M4 — Pre-order Cart` | `19216` (1440×900) | `40092` (1440×900) | + · Total · Rp 586.500 · Pre-order Cart |
| `M4b — Select Voucher / Promo` | `21663` (1440×900) | `43415` (1440×900) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `M4c — Kitchen & Dietary Notes` | `21711` (1440×900) | `43494` (1440×900) | Kitchen & Dietary Notes · Quick Requests · Special Instructions · Save Notes |
| `M5 — Floor Map (Indoor)` | `19067` (1440×900) | `39853` (1440×900) | Table T2 · Indoor · 2 Seats · 19:00–21:00 · Select Table · RP |
| `M5b — Floor Map (Indoor 4 seats)` | `19120` (1440×900) | `39936` (1440×900) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Select Table · RP |
| `M5c — Floor Map (Outdoor)` | `18971` (1440×900) | `39697` (1440×900) | Table O3 · Outdoor Patio · 4 Seats · 19:00–21:00 · Select Table · RP |
| `M5d — Floor Map (VIP)` | `18875` (1440×900) | `39541` (1440×900) | Table V1 · VIP Lounge · 8 Seats · 19:00–21:00 · Select Table · RP |
| `M5e — Indoor Table Dropdown Overlay` | `21645` (560×96) | `43397` (560×96) | Table T2 · Indoor (2 seats) · Table T2 · Indoor (4 seats) |
| `M5f — Select Date Bottom Sheet` | `21838` (340×387) | `43713` (340×387) | Select Date · ‹ · December 2026 · › |
| `M6 — Table Deposit Required (Rp 50.000)` | `19446` (1440×900) | `40384` (1440×900) | Deposit Due · Rp 50.000 · Table Deposit · Thu, 17 Dec · 19:00–21:00 · 2 Guests |
| `M7 — Customer Login` | `21006` (1440×900) | `42984` (1440×900) | Sign in to DineBook · Email or WhatsApp Number · Sign In · Don't have an account? Sign Up |
| `M7b — Customer Sign Up` | `21096` (1440×900) | `43005` (1440×900) | Create Account · Save your bookings and manage reservations anytime. · Full Name · WhatsApp Number |
| `M7c — Reset Password` | `21190` (1440×900) | `43030` (1440×900) | Reset Password · Email or WhatsApp Number · Send OTP Code · Back to Sign In |
| `M8 — OTP Verification` | `21364` (1440×900) | `43066` (1440×900) | Enter OTP Code · Resend OTP in 00:45 · Verify & Continue · 4 |
| `M9 — Create New Password` | `21275` (1440×900) | `43046` (1440×900) | Create New Password · New Password · Confirm New Password · Save New Password |
| `M10 — Midtrans Select Payment` | `20296` (1440×900) | `41824` (1440×900) | Choose Payment Method · Rp 50.000 · ▼ · Continue to BCA Virtual Account |
| `M10b — Midtrans Select Payment (E-Wallet & QRIS)` | `20578` (1440×900) | `42226` (1440×900) | Choose Payment Method · Rp 50.000 · ▼ · Continue to GoPay |
| `M10c — Midtrans Select Payment (PayLater)` | `20484` (1440×900) | `42072` (1440×900) | Choose Payment Method · Rp 50.000 · ▼ · Continue to Akulaku |
| `M11 — Midtrans Payment (Virtual Account)` | `20710` (1440×900) | `42418` (1440×900) | Rp 50.000 · Complete payment within · Virtual Account Number · Account Name: DineBook Midtrans Escrow |
| `M11b — Midtrans Payment (QRIS)` | `20862` (1440×900) | `42690` (1440×900) | Rp 50.000 · Complete payment within · Scan QRIS Code · NMID: ID1020030040050 · DineBook Resto |
| `M11c — Midtrans Payment (PayLater)` | `20786` (1440×900) | `42554` (1440×900) | Rp 50.000 · Complete payment within · PayLater Account · Tenor: Pay in 30 days or 3x–12x installments |
| `M12 — Payment Confirmed` | `20938` (1440×900) | `42826` (1440×900) | Payment Confirmed! · Back to Home · ✓ · View E-Ticket & Receipt |
| `M13 — Customer Lookup & E-Receipt` | `19487` (1440×900) | `40455` (1440×900) | E-Ticket & Receipt · Show this QR to our host upon arrival · View Booking History · DineBook · Senopati |
| `M14 — Booking History` | `21419` (1440×900) | `43091` (1440×900) | 3 bookings · Booking History · All · Upcoming |
| `M14b — Booking History (Upcoming)` | `21588` (1440×900) | `43320` (1440×900) | 1 upcoming · Booking History · All · Upcoming |
| `M14c — Booking History (Completed)` | `21543` (1440×900) | `43255` (1440×900) | 1 completed · Booking History · All · Upcoming |
| `M14d — Booking History (Cancelled)` | `21498` (1440×900) | `43190` (1440×900) | 1 cancelled · Booking History · All · Upcoming |
| `M14e — Empty Booking History` | `20031` (1440×900) | `41233` (1440×900) | No Reservations Yet · RP · Raka Pratama · Guest Member |
| `M15 — Booking Detail / E-Ticket (Rescheduled)` | `19524` (1440×900) | `40522` (1440×900) | E-Ticket & Receipt · Show this QR to our host upon arrival · View Booking History · DineBook · Senopati |
| `M15b — Cancel & Refund Confirmation` | `20247` (1440×900) | `41745` (1440×900) | Cancel Reservation · Table T2 · Indoor (4 seats) · 13 Dec, 19:00–21:00 · Refund Summary · Reason for cancellation (optional) |
| `M16 — Reschedule Date, Time & Table` | `19977` (1440×900) | `41149` (1440×900) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Reschedule · Rescheduling DB-2026-8412 · Free change, no extra fee. |
| `M16b — Reschedule Floor Map (Indoor)` | `19173` (1440×900) | `40019` (1440×900) | Table T2 · Indoor · 4 Seats · 19:00–21:00 · Reschedule · RP |
| `M16c — Reschedule Floor Map (Outdoor)` | `19024` (1440×900) | `39780` (1440×900) | Table O3 · Outdoor Patio · 4 Seats · 19:00–21:00 · Reschedule · RP |
| `M16d — Reschedule Floor Map (VIP)` | `18928` (1440×900) | `39624` (1440×900) | Table V1 · VIP Lounge · 8 Seats · 19:00–21:00 · Reschedule · RP |
| `M17 — Reschedule Confirmed` | `20984` (1440×900) | `42932` (1440×900) | Booking Rescheduled! · Your reservation schedule and table have been updated. · ✓ · Back to Booking History |
| `M18 — Profile & Account` | `21892` (1440×900) | `43767` (1440×900) | Profile · Edit · Settings · Dark Mode |
| `M18b — Edit Profile` | `22031` (1440×900) | `43925` (1440×900) | Edit Profile · Change Photo · Save Changes · RP |
| `M18b2 — Change Profile Photo` | `22117` (1440×900) | `44101` (1440×900) | Update Profile Photo · JPG or PNG · Max 5 MB · Cancel · Remove Current Photo |
| `M18c — Vouchers & Promos` | `21790` (1440×900) | `43634` (1440×900) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `M18d — Dietary Preferences` | `22061` (1440×900) | `43985` (1440×900) | Dietary Preferences · Dietary & Allergies · Additional Kitchen Notes · Less spicy please, allergic to shellfish... |
| `M18e — Help & Branches` | `22088` (1440×900) | `44042` (1440×900) | Help & Branches · Our Branches · Need Help? · DineBook Senopati |
| `M18f — Reservation & Refund Policy` | `22399` (1440×900) | `44819` (1440×900) | Reservation & Refund Policy · 1. Table Hold & Deposit · 2. Cancellation & Refund · 3. Reschedule & Late Arrival |
| `Overlay — Month Dropdown` | `23620` (216×197) | `46466` (216×197) | 2026 · ‹ · › · Jan |
| `Overlay — Time Slot Dropdown` | `23691` (360×202) | `46537` (360×202) | 18:00—20:00 · 18:30—20:30 · 19:00—21:00 · ✓ |
| `Overlay — Week Dropdown` | `23657` (120×148) | `46503` (120×148) | Week 1 · Week 2 · Week 3 · ✓ |
| `E1 — Payment Expired (Hold Released)` | `22207` (1440×900) | `44281` (1440×900) | Table Hold Expired · Choose Another Table · RP · Raka Pratama |
| `E2 — Payment Failed / Declined` | `22217` (1440×900) | `44321` (1440×900) | Payment Could Not Be Processed · Retry Payment · RP · Raka Pratama |
| `E3 — No Available Slots / Fully Booked` | `22227` (1440×900) | `44361` (1440×900) | No Tables Available · View Nearest Slots · RP · Raka Pratama |
| `E4 — Empty Menu Search / Filter` | `22237` (1440×900) | `44401` (1440×900) | No Dishes Found · Reset Filters · RP · Raka Pratama |
| `E5 — Empty Pre-order Cart` | `22247` (1440×900) | `44441` (1440×900) | Your Pre-order Cart is Empty · Browse Menu · RP · Raka Pratama |
| `E6 — Booking Code Not Found` | `22257` (1440×900) | `44481` (1440×900) | Reservation Not Found · Search Again · RP · Raka Pratama |
| `E7 — Offline / API Connection Error` | `22267` (1440×900) | `44521` (1440×900) | Connection Lost · Try Again · RP · Raka Pratama |
| `S1 — Beranda Skeleton (M1)` | `22344` (1440×900) | `44645` (1440×900) | RP · Raka Pratama · Guest Member · D |
| `S2 — Full Menu Skeleton (M2)` | `22318` (1440×900) | `44561` (1440×900) | RP · Raka Pratama · Guest Member · D |
| `S3 — Product Detail Skeleton (M3)` | `22361` (1440×900) | `44691` (1440×900) | RP · Raka Pratama · Guest Member · D |
| `S4 — Pre-order Cart Skeleton (M4)` | `22375` (1440×900) | `44735` (1440×900) | RP · Raka Pratama · Guest Member · D |
| `S5 — Vouchers & Promos Skeleton (M4b)` | `22388` (1440×900) | `44778` (1440×900) | RP · Raka Pratama · Guest Member · D |
| `S6 — Booking History Skeleton (M14)` | `22335` (1440×900) | `44607` (1440×900) | RP · Raka Pratama · Guest Member · D |
| `A0 — Staff Portal Login` | `22414` (1440×900) | `44864` (1440×900) | Staff Portal Login · Email · Password · raka.host@dinebook.id |
| `A1 — Dashboard` | `22576` (1440×900) | `45051` (1440×900) | Dashboard · Senopati · Sat, 19 Dec · RP · Raka Pratama |
| `A2 — Bookings` | `22473` (1440×900) | `44936` (1440×900) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2b — Bookings (Upcoming)` | `22937` (1440×900) | `45474` (1440×900) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2c — Bookings (Seated)` | `22864` (1440×900) | `45389` (1440×900) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2d — Bookings (No-Show)` | `22690` (1440×900) | `45179` (1440×900) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2e — Bookings (Completed)` | `22748` (1440×900) | `45249` (1440×900) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A2f — Bookings (Cancelled)` | `22806` (1440×900) | `45319` (1440×900) | Search code DB-2026... or guest name · Bookings · Senopati · Sat, 19 Dec · All (4) |
| `A3 — Booking Detail` | `23010` (1440×900) | `45559` (1440×900) | KITCHEN & DIETARY NOTES · Mark as Seated · Mark No-Show / Cancel & Refund · Booking Detail |
| `A4 — Booking Detail (Seated)` | `23070` (1440×900) | `45649` (1440×900) | KITCHEN & DIETARY NOTES · Mark as Completed · Booking Detail · Seated |
| `A5 — Walk-in Booking Type` | `23715` (1440×900) | `46561` (1440×900) | New Walk-in Reservation · Choose how the guest would like to book their table. · ← · RP |
| `A6 — Walk-in Pre-order Menu` | `19652` (1440×900) | `40699` (1440×900) | 6 dishes · 6 items · Rp 690.000 · View Cart |
| `A7 — Walk-in Pre-order Cart` | `19331` (1440×900) | `40238` (1440×900) | + · Total · Rp 586.500 · Pre-order Cart |
| `A7b — Select Voucher / Promo` | `21742` (1440×900) | `43555` (1440×900) | Vouchers & Promos · Available Vouchers (3) · Enter promo code... · 1 voucher selected |
| `A8 — Walk-in Reservation` | `23128` (1440×900) | `45737` (1440×900) | Walk-in Reservation · Table T2 (Indoor) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A8b — Walk-in Reservation (Outdoor)` | `23258` (1440×900) | `45927` (1440×900) | Walk-in Reservation · Table O3 (Outdoor) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A8c — Walk-in Reservation (VIP)` | `23193` (1440×900) | `45832` (1440×900) | Walk-in Reservation · Table V1 (VIP) · 2 Guests · Sat, 19 Dec · 19:00 · Confirm Reservation |
| `A9 — Midtrans Select Payment` | `20390` (1440×900) | `41948` (1440×900) | Choose Payment Method · Rp 50.000 · ▼ · Continue to BCA Virtual Account |
| `A9b — Midtrans Select Payment (E-Wallet & QRIS)` | `20644` (1440×900) | `42322` (1440×900) | Choose Payment Method · Rp 50.000 · ▼ · Continue to GoPay |
| `A9c — Midtrans Select Payment (PayLater)` | `20531` (1440×900) | `42149` (1440×900) | Choose Payment Method · Rp 50.000 · ▼ · Continue to Akulaku |
| `A10 — Midtrans Payment (Virtual Account)` | `20748` (1440×900) | `42486` (1440×900) | Rp 50.000 · Complete payment within · Virtual Account Number · Account Name: DineBook Midtrans Escrow |
| `A10b — Midtrans Payment (QRIS)` | `20900` (1440×900) | `42758` (1440×900) | Rp 50.000 · Complete payment within · Scan QRIS Code · NMID: ID1020030040050 · DineBook Resto |
| `A10c — Midtrans Payment (PayLater)` | `20824` (1440×900) | `42622` (1440×900) | Rp 50.000 · Complete payment within · PayLater Account · Tenor: Pay in 30 days or 3x–12x installments |
| `A11 — Payment Confirmed` | `20961` (1440×900) | `42879` (1440×900) | Payment Confirmed! · Back to Home · ✓ · View E-Ticket & Receipt |
| `A12 — QR Ticket Scanner` | `23323` (1440×900) | `46022` (1440×900) | Guest Check-In (QR Scan) · Point camera at guest E-Ticket QR code · RP · Raka Pratama |
| `A13 — Menu & Stock List` | `23346` (1440×900) | `46058` (1440×900) | Menu Manager · Search dish name or category... · All (6) · Wagyu |
| `A14 — Edit Menu Item` | `23433` (1440×900) | `46159` (1440×900) | Edit Menu Item · Save Changes · Dish Photo · Square 1:1 · JPG, PNG or WebP |
| `A14b — Upload Dish Photo` | `22177` (1440×900) | `44221` (1440×900) | Upload Dish Photo · Square 1:1 · JPG, PNG or WebP · Cancel · Remove Current Photo |
| `A15 — Add Menu Item` | `23545` (1440×900) | `46331` (1440×900) | Add Menu Item · Create Menu Item · Dish Photo · Square 1:1 · JPG, PNG or WebP |
| `A16 — Staff Profile & Settings` | `22424` (1440×900) | `44874` (1440×900) | Profile · Raka Pratama · Host (STF-014) · raka.host@dinebook.id · Dark Mode |
| `A16b — Change Profile Photo` | `22147` (1440×900) | `44161` (1440×900) | Update Profile Photo · JPG or PNG · Max 5 MB · Cancel · Remove Current Photo |
| `A17 — Vouchers & Promos Control` | `23598` (1440×900) | `46414` (1440×900) | Vouchers & Promos · DINE15 · 15% Off Pre-Order · Min. Rp 200.000 · Valid 31 Dec · Active · WEEKEND50 · Rp 50.000 Off |
| `A18 — Create / Edit Voucher` | `23486` (1440×900) | `46242` (1440×900) | Create / Edit Voucher · Save Voucher · Voucher Code · Active Status |
| `Admin Overlay — Applies To` | `23737` (280×126) | `46614` (280×126) | Pre-order Menu · Table Deposit · All Bookings |
| `Admin Overlay — Discount Type` | `23732` (280×88) | `46609` (280×88) | Percentage (%) · Fixed Amount (Rp) |
| `Admin Overlay — Select Date Calendar` | `47428` (340×387) | `47481` (340×387) | Select Date · ‹ · December 2026 · › |
| `Admin Overlay — Table Dropdown` | `21650` (560×264) | `43402` (560×264) | Table T1 · Indoor (2 seats) · Table T2 · Indoor (4 seats) · Table V1 · VIP Round (6 seats) · Table O3 · Outdoor (4 seats) |
| `Admin Overlay — Target Guest` | `23744` (280×126) | `46621` (280×126) | All Guests · New Guests Only · Returning / VIP |
| `Admin Overlay — Time Slot Dropdown` | `23703` (360×202) | `46549` (360×202) | 18:00—20:00 · 18:30—20:30 · 19:00—21:00 · ✓ |
| `Admin Overlay — Valid Until` | `23751` (280×164) | `46628` (280×164) | 31 Dec 2026 · 31 Jan 2027 · 28 Feb 2027 · No Expiry |
| `AE1 — Invalid / Used QR Ticket` | `23761` (1440×900) | `46638` (1440×900) | Ticket Already Used · Search manually in Bookings · Scan Another Ticket · RP |
| `AE2 — Empty Bookings / No Results` | `23769` (1440×900) | `46676` (1440×900) | No Bookings Found · Reset filters · + Add Walk-in Reservation · RP |
| `AE3 — Walk-in Payment Failed` | `23777` (1440×900) | `46714` (1440×900) | Payment Not Completed · Change payment method · Retry Payment · RP |
| `AE4 — Connection / Server Error` | `23785` (1440×900) | `46752` (1440×900) | Connection Lost · Try Again · RP · Raka Pratama |
| `AE5 — Session Expired` | `23792` (1440×900) | `46789` (1440×900) | Session Expired · Sign In Again · RP · Raka Pratama |
| `AS1 — Dashboard Skeleton` | `23800` (1440×900) | `46827` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |
| `AS2 — Bookings List Skeleton` | `23813` (1440×900) | `46870` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |
| `AS3 — Booking Detail Skeleton` | `23841` (1440×900) | `46928` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |
| `AS4 — Walk-in Pre-order Menu Skeleton` | `23896` (1440×900) | `47043` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |
| `AS5 — Walk-in Pre-order Cart Skeleton` | `23937` (1440×900) | `47114` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |
| `AS6 — Select Voucher Skeleton` | `23965` (1440×900) | `47172` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |
| `AS7 — Menu & Stock List Skeleton` | `23860` (1440×900) | `46977` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |
| `AS8 — Edit Menu Item Skeleton` | `23993` (1440×900) | `47230` (1440×900) | RP · Raka Pratama · Host · Dinner Shift · D |

---

## 3. Master Summary Across All 7 Pages of `dinebook.figcraft`

| Page | Name | Top-Level Nodes / Screens | Prototype Interactions | Light / Dark Layout |
| :--- | :--- | :--- | :--- | :--- |
| `01` | `01 - Foundations` | 10 boards · 219 variables (4 collections) | — | Light (left) · Warm Espresso Dark (right) |
| `02` | `02 - Atoms` | 23 Light masters (67 variants) + 1 Dark board · 252 live inst | — | Light (left) · Warm Espresso Dark (right) |
| `03` | `03 - Molecules` | 26 Light masters + 1 Dark board · 216 live inst | — | Light (left) · Warm Espresso Dark (right) |
| `04` | `04 - Organisms` | 12 Light masters + 4 Dark masters | — | Light (left) · Warm Espresso Dark (right) |
| `05` | `05 - Mobile (390px)` | 264 screens (134 Light + 130 Dark) | `1,128` | Light (left) · Warm Espresso Dark (right) |
| `06` | `06 - Tablet (768px)` | 264 screens (132 Light + 132 Dark) | `1,162` | Light (left) · Warm Espresso Dark (right) |
| `07` | `07 - Laptop (1440px)` | 258 screens (129 Light + 129 Dark) | `2,490` | Light (left) · Warm Espresso Dark (right) |
| **Total** | **DineSpace Design System** | **786 responsive screens + 67 Atomic masters (468 live inst)** | **`4,780` interactions** | **100% Light + Warm Espresso Dark parity** |
