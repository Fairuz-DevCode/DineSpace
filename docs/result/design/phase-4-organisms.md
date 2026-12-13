# Phase 4 Result — Organisms (`04 - Organisms`)

> **Design Source**: [dinebook.figcraft](../../../.figcraft/dinebook.figcraft) · Page `04 - Organisms` (Page ID `1312`)
> **Verified Audit**: **16 Active Organism Masters** (**12 Light Mode** on left `x=60..1400`, **4 Warm Espresso Dark Mode** on right `x=1760+`) · **0 overlaps** · **14 unused boilerplate organisms pruned**

---

## 1. Pruned Boilerplate Log (14 Items Removed)
`1316` & `1332` (orphan unnamed instances), `1341` (`Mobile Bottom Tab Bar` duplicate), `1342` (`Footer Section`), `1385` (`Activity Feed Panel`), `1386` (`Advanced Data Table`), `1573` (`Multi-Step Booking Wizard`), `1575` (`Authentication Card`), `1576` (`Settings Section Form`), `1672` (`Hero Banner Section`), `1673` (`Filterable Catalog Grid`), `1675` (`Kanban Waitlist Board`), `1802` (`Slide-Over Detail Sheet`), and `1803` (`Command Palette`).

---

## 2. Detailed Organism Inventory — Light Mode (Left, `x=60..1400`)

### Section 01 · Navigation & App Chrome (`y=156`)
| Node ID | Type | Organism Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & States |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1340` | `component` | `Desktop Left Sidebar (240px Light)` | `60, 220` | `240 × 480` | `Sidebar Top` (`198×378`: brand header + nav list `Overview`, `Live Floor Map`, `Reservations`, `Waitlist & Shifts`, `Menu & Media`, `Analytics`) + `Sidebar Staff Card` (`198×52`: `Maya Lin · Admin`). Persistent `240px` left rail on Page 7 Laptop (`1440px`). |
| `5998` | `componentSet` | `Floating Bottom Nav` | `360, 220` | `980 × 98` | 3 variants (`358 × 58px` pill, `shadow-md`, centered `480 × 58px` on Tablet): `5944` `Active=Home`, `5955` `Active=Menu`, `5966` `Active=Bookings`. Extended to 5 tabs on Admin (`Dashboard`, `Bookings`, `QR Scan`, `Menu`, `Profile`). |

### Section 02 · Discovery, Floor Map & Pre-order (`y=784`)
| Node ID | Type | Organism Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & States |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `5929` | `componentSet` | `Hero Branch Auto-Carousel` | `60, 848` | `1250 × 292` | 3 slides (`390 × 252px` each): `5891` `Slide=Senopati` (`★ 4.9 · Senopati, Jakarta`, `DineBook Bistro`, `Open until 23:00`), `5905` `Slide=Kemang` (`★ 4.8 · Kemang`, `Botanical Garden Terrace & Grill`), `5917` `Slide=PIK2` (`★ 4.9 · PIK 2`, `Sunset Bay Dining & Private VIP · Open until 24:00`). |
| `1383` | `component` | `Interactive 2D Floor Map` | `60, 1212` | `760 × 403` | `Floor Map Controls` (`718×45`: zone tabs `All/Indoor/Outdoor/VIP` + legend `Available/Reserved/Occupied`) + `Floor Map Canvas` (`718×300`: `MAIN ENTRANCE`, `VIP LOUNGE`, `BAR & OPEN KITCHEN`, clickable `2D Table Node` SVG tables). |
| `47968` | `component` | `Pre-order Cart Split Layout (Desktop)` | `880, 1212` | `520 × 290` | `Header Row` (`Pre-order Cart` + `32×32` `#C87A2B` `+` FAB) + `Split Body`: Left `Left Items Col` (`Truffle Wagyu Don · 2x Rp 370.000`, `Crispy Salmon Mentai · 1x Rp 145.000`), Right `Right Summary Col` (`210px`: `DINE15 applied (-Rp 103.500)`, `Table Deposit Waived ✓`, `Rp 586.500`, `Select Table & Time` CTA). |

### Section 03 · Checkout, Payment & E-Ticket (`y=1700`)
| Node ID | Type | Organism Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & States |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1574` | `component` | `Checkout & Payment Summary Card` | `60, 1764` | `460 × 465` | `Countdown Banner` (`14:59`) + 2× `Selection Option Card` (`Table Deposit Only Rp 50.000` / `Pre-order Menu Rp 235.000`) + `Promo Code Input` (`DINE15`) + `Key-Value Summary Row` + Primary `Button`. Centered at `880px` focal width on Laptop. |
| `1674` | `component` | `Digital Receipt / Ticket Card` | `580, 1764` | `358 × 320` | `Ticket Header` (brand + `Paid` badge) + `Ticket Code Row` (`DB-2026-8412` monospace) + `Key-Value` rows (`Indoor · T2 (4)`, `13 Dec, 19:00–21:00`) + `Ticket Actions` (`Reschedule` Outline + `Cancel` Destructive). |

### Section 04 · Admin Dashboard & Editor (`y=2316`)
| Node ID | Type | Organism Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & States |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1382` | `component` | `KPI Overview Grid` | `60, 2380` | `1088 × 106` | 4× `KPI Summary Card` instances (`1088px` row; adapts to 2×2 grid on Laptop `A1` alongside Dark Espresso `#2C1E16` Total Revenue hero card). |
| `1384` | `component` | `Analytics Chart Card` | `60, 2558` | `480 × 233` | `Chart Header` (`Occupancy & Revenue (7d)` + period selector) + `Chart Bars` (`438×140`, Mon–Sun bars with Warm Amber peak highlight on Saturday). |
| `47987` | `component` | `Menu Item Editor (2-Column Form)` | `600, 2558` | `568 × 233` | `Form Columns`: Left `Photo Card` (`168px` compact preview; `240px` Tablet / `340px` Laptop with `208×208` / `300×300` preview + `Change Photo`), Right `Right Form Col` (`Basic Info Card` + `Details Card` + right-aligned `Save Changes` pill CTA). |

### Section 05 · Overlays & Modal Dialogs (`y=2876`)
| Node ID | Type | Organism Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & States |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1801` | `component` | `Modal Dialog` | `60, 2940` | `420 × 265` | `Modal Header` (`Midtrans Snap Payment` + close `×`) + `Countdown Banner` (`14:59`) + `Key-Value Summary Row` (`Rp 50,000`) + Primary `Button` (`Confirm & Pay Rp 50,000`). |
| `48007` | `component` | `Compact Calendar Date Picker Overlay` | `540, 2940` | `300 × 220` | `Cal Header` (`December 2026` + `‹ ›`) + `Weekdays` (`Mo..Su`) + `Days Row` (`19` highlighted in `28×28` `#C87A2B` circle) + `Footer` (`Sat, 19 Dec 2026` + `Select Date` pill CTA). |

---

## 3. Detailed Organism Inventory — Warm Espresso Dark Mode (Right, `x=1760+`)
All nested layout wrappers verified `fill: none` (transparent) over `#12100E` canvas:

| Node ID | Type | Organism Name | Pos (`x, y`) | Size (`w × h`) | Theme & Anatomy Details |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `47958` | `component` | `Desktop Left Sidebar (240px Dark)` | `1760, 220` | `240 × 344` | `#12100E` surface, `1px #332E2B` border, `#FAF8F5` `DineSpace` wordmark, `#E09142` active pill (`#12100E` bold text), transparent idle nav rows (`#A8A29E`). |
| `48001` | `component` | `QR Check-in Scanner Card` | `2060, 220` | `320 × 233` | `A12` camera scanner: `#12100E` card, `Viewfinder` (`278×112`, `#231F1D`, `1.5px #E09142` reticle `[ Align Guest E-Ticket QR ]`), `Manual Input` (`278×36`, `#2A2523`, `Or enter code: DB-2026-8412`). |
| `48120` | `component` | `Pre-order Cart Split (Dark)` | `1760, 688` | `520 × 270` | `#12100E` shell, `#231F1D` item & summary cards, `#E09142` prices/FAB/CTA, `#22C55E` `DINE15 (-Rp 103.500)`. |
| `48138` | `component` | `Compact Calendar Overlay (Dark)` | `2340, 688` | `300 × 220` | `#12100E` card, `1px #332E2B` border, `#E09142` active date `19` (`#12100E` bold) + `Select Date` pill CTA. |
