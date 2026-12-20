# Phase 3 Result — Molecules (`03 - Molecules`)

> **Design Source**: [dinebook.figcraft](../../../.figcraft/dinebook.figcraft) · Page `03 - Molecules` (Page ID `1053`)
> **Verified Audit**: **26 Light Mode Molecule Masters** + **1 Warm Espresso Dark Mode Molecules Board** · **216 live instances in Pages 5–7 (0 orphaned)** · **0 overlaps** · **9 unused boilerplate molecules pruned**

---

## 1. Pruned Boilerplate Log (9 Molecules Removed)
`Password Strength Field` (`1062`), `Top Navigation Bar / Desktop` (`1104`), `Breadcrumb Trail` (`1106`), `Pagination Controls` (`1107`), `Timeline Activity Item` (`1180`), `Rating Summary Block` (`1181`), `Toast Notification` (`1230`), `Confirmation Prompt Box` (`1233`), and `Time Slot Picker Grid` (`1260`).

---

## 2. Detailed Anatomy of Every Active Molecule (Light Mode — Left)

### Section 01 · Form & Input Molecules (`y=156`)
| Node ID | Molecule Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & Copy | Live Instances |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1057` | `Form Field Group` | `60, 216` | `249 × 88` | `Label` (`Dining Area *`) + `Select Trigger` (`1064`) + `Helper` (`Choose Indoor, Outdoor Garden, or Private VIP`) | — |
| `1058` | `Search Bar with Filter` | `360, 216` | `308 × 44` | `Search Input` (`1068`) + filter `Icon Button` (`1073`) | — |
| `1059` | `Phone Number Input Group` | `720, 216` | `294 × 88` | `Label` (`WhatsApp Number`) + `Phone Row` (`+62` · `812-3456-7890`) + `Helper` (`E-ticket & payment link sent via WhatsApp`) | — |
| `5995` | `Search Bar Pill` | `1070, 216` | `358 × 44` | `Search Bar Icon` (`16×16`) + `Search Bar Placeholder` (`Search menu, wagyu, dessert...`) | **24** |
| `1060` | `Promo Code Input` | `60, 372` | `288 × 88` | `Label` (`Promo / Voucher Code`) + `Promo Row` (`DINE15` + `Apply` btn) + `Status Helper` (`15% pre-order discount applied`) | — |
| `1061` | `File Upload Dropzone` | `408, 372` | `320 × 186` | `Upload Icon Box` (`40×40`) + `Dropzone Title` (`Upload Floor Plan or Dish Photo`) + `Dropzone Hint` (`PNG, JPG or WebP up to 5MB (AWS S3)`) + `Button` (`136px`) | — |

### Section 02 · Navigation, Tabs & Filter Molecules (`y=640`)
| Node ID | Molecule Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & Copy | Live Instances |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1105` | `Top Navigation Bar / Mobile` | `60, 700` | `390 × 54` | `Navbar Back Button` (`38×38` circle) + centered/left title slot | **102** |
| `1109` | `Segmented Tab Switcher` | `510, 700` | `269 × 45` | 4× `Tab Trigger` (`61.75×35` each): `All` / `Indoor` / `Outdoor` / `VIP` | **48** |
| `1108` | `Filter Chip Bar` | `840, 700` | `454 × 44` | 5× `Filter Chip` (`Indoor`, `Outdoor`, `VIP`, `Paid`, `Pending`) + `Reset` ghost button (`84px`) | — |
| `5977` | `Visual Category Bar` | `60, 824` | `390 × 88` | 5× `Cat Item` (`54×76` circular photo + label): `Wagyu`, `Seafood`, `Dessert`, `Drinks`, `Snack` | **24** |
| `47864` | `Sticky Bottom Summary Bar` | `510, 824` | `440 × 72` | `Left Summary` (`Total · 6 items` + `Rp 586.500` `16px Bold`) + `Primary Pill CTA` (`186×44`, `#C87A2B`, `Select Table & Time`) | — |

### Section 03 · Cards, Bookings & Menu Molecules (`y=996`)
| Node ID | Molecule Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & Copy |
| :--- | :--- | :--- | :--- | :--- |
| `1176` | `KPI Summary Card` | `60, 1056` | `260 × 106` | `KPI Label` (`Occupancy Rate`) + `KPI Row` (`78%` hero number + status badge) |
| `1177` | `Menu Pre-order Card` | `380, 1056` | `358 × 126` | `Image Aspect Frame` (`76×76` `1:1`) + `Dish Body` (`Truffle Wagyu Don`, `A5 striploin, onsen egg, black truffle tare`, `Rp 50.000`, `Number Stepper`) |
| `1178` | `User Profile Row` | `798, 1056` | `340 × 66` | `User Left` (`Avatar AR` + `Alex Rivera` + `alex.rivera@dinebook.io`) + `Status Badge` (`Paid`) |
| `1179` | `Key-Value Summary Row` | `1198, 1056` | `320 × 35` | `Row Key` (`Table Deposit (4 guests)`) + `Row Value` (`Rp 50,000`) |
| `47870` | `Booking List Card` | `60, 1252` | `336 × 108` | `Top Row` (`Raka Pratama` + `• Upcoming` `#C87A2B`) · `Meta` (`19:00 · Table T2 (Indoor) · 4 pax`) · `Bottom Row` (`Pre-order · 3 items · #8412` + `Rp 586.500`) |
| `47878` | `Voucher Card (Client & Admin)` | `456, 1252` | `360 × 88` | `Badge Left` (`64×64` `#C87A2B`, `15% OFF`) · `Info` (`DINE15` + `Pre-order Dining Discount · Min. Rp 200.000`) · `Radio Active` (`20×20` `#C87A2B` `5px` stroke) |
| `47886` | `Menu Stock Toggle Row` | `876, 1252` | `336 × 76` | `Dish Thumb` (`48×48` `#EAE3D9`) · `Meta` (`Truffle Wagyu Don` + `Rp 185.000 · Available` `#C87A2B`) · `Stock Switch ON` (`44×24` `#16A34A`) |

### Section 04 · Feedback, Empty & Skeleton Molecules (`y=1444`)
| Node ID | Molecule Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & Copy | Live Instances |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1229` | `Alert Inline Banner` | `60, 1504` | `480 × 44` | `Info Icon` (`18×18`) + `Alert Text` (`Free reschedule or cancel up to 24 hours before your reservation.`) | **18** |
| `1231` | `Countdown Banner` | `600, 1504` | `420 × 48` | `Countdown Left` (`Table held for payment`) + `Countdown Pill` (`56×26`, `14:59`) | — |
| `1232` | `Empty State Block` | `60, 1624` | `340 × 152` | `Empty Title` (`No tables available for this slot`) + `Empty Desc` (`Try another time or join the priority waitlist.`) + `Button` (`Join Waitlist`) | — |
| `1301` | `Skeleton List Row` | `460, 1624` | `340 × 74` | `Skeleton Placeholder` circle/thumb + `Skeleton Lines` (`254×36`) | — |
| `1302` | `Skeleton Card` | `860, 1624` | `380 × 114` | `Skeleton Placeholder` (`80×80`) + `Skeleton Card Lines` (`250×58`) | — |

### Section 05 · Selection & Cart Line-Item Molecules (`y=1860`)
| Node ID | Molecule Name | Pos (`x, y`) | Size (`w × h`) | Child Layer Anatomy & Copy |
| :--- | :--- | :--- | :--- | :--- |
| `1258` | `Selection Option Card / Selected` | `60, 1920` | `360 × 66` | Active Warm Amber border + `Radio Button` (`Table Deposit Only`) + `Price` (`Rp 50.000`) |
| `1259` | `Selection Option Card / Unselected` | `480, 1920` | `360 × 64` | Neutral border + `Radio Button` (`Pre-order Menu`) + `Price` (`Rp 235.000`) |
| `1261` | `Quantity & Price Line Item` | `900, 1920` | `460 × 70` | `Item Left` (`Truffle Wagyu Don` + `Rp 185,000 / portion`) + `Item Right` (`Number Stepper` + `Rp 370.000`) |

---

## 3. Warm Espresso Dark Mode Molecules Board (Right, `x=1720`)
- **Node `48073` (`764 × 460`, `x=1720, y=156`, `#12100E` canvas, `1px #332E2B` border, all layout wrapper rows transparent `fill: none`)**:
  - **Row 1 (`48075`)**: `Sticky Bottom Summary Bar (Dark)` (`380×72`, `#262220`, `#E09142` CTA) + `Booking List Card (Dark)` (`300×104`, `#231F1D`, `#E09142` `• Upcoming`).
  - **Row 2 (`48091`)**: `Voucher Card (Dark)` (`340×84`, `#3B2618` tint, `1.5px #E09142` border, `#E09142` `15% OFF` badge) + `Menu Stock Toggle Row (Dark)` (`340×84`, `#231F1D`, `#22C55E` toggle).
  - **Row 3 (`48108`)**: `Countdown Banner (Dark)` (`340×44`, `#2F2114`, `1px #4A3F38`, `#E09142` `14:59`) + `Skeleton Card (Dark)` (`340×76`, `#231F1D`, `#2A2523` shimmer).
