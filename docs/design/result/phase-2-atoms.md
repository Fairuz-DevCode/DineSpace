# Phase 2 Result — Atoms (`02 - Atoms`)

> **Design Source**: [dinebook.figcraft](../../../.figcraft/dinebook.figcraft) · Page `02 - Atoms` (Page ID `132`)
> **Verified Audit**: **23 Light Mode Atom Masters** (**67 total variants** across 20 component sets + 3 components) + **1 Warm Espresso Dark Mode Atoms Board** · **252 live instances in Pages 5–7 (0 orphaned)** · **0 overlaps**

---

## 1. Pruned Boilerplate Log (9 Atoms Removed)
| Removed Component | Former Node ID | Reason for Removal |
| :--- | :--- | :--- |
| `Link / Anchor` | `872` | 0 instances in Pages 5–7; inline actions use Ghost Buttons or Tabs |
| `Copy Button` | `873` | 0 instances in Pages 5–7 |
| `Checkbox` | `928` | 0 instances in Pages 5–7; DineSpace uses `Radio Button`, `Switch`, and `Filter Chip` |
| `Pagination Item` | `954` | 0 instances in Pages 5–7; lists use filter chips & scroll |
| `Breadcrumb Item` | `948` | 0 instances in Pages 5–7; sub-screens use Back Arrow + Title header |
| `Rating Star & Score` | `965` | 0 instances in Pages 5–7 |
| `Kbd Badge` | `968` | 0 instances in Pages 5–7 (no keyboard shortcut palette) |
| `Progress Bar` | `1007` | 0 instances in Pages 5–7 |
| `Tooltip` | `1009` | 0 instances in Pages 5–7 |

---

## 2. Exhaustive Variant & State Specification (Light Mode — Left)

### Section 01 · Action & Trigger Atoms (`y=120`)

#### 1.1 `Button` — ComponentSet `1052` (`x=60, y=180`, `740 × 324`) · **LIVE: 132 instances**
4 Variants × 5 States = **20 variants** (every button `160 × 44px` base; `136 × 44` for Reschedule CTA; `220–240 × 46–48` for Desktop/Tablet forms & empty states):

| Variant | Default | Hover | Focused | Pressed | Disabled |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary** | `1016` ★ (`132 inst`) | `1024` | `1032` | `1040` | `1048` |
| **Outline** | `1014` | `1022` | `1030` | `1038` | `1046` |
| **Ghost** | `1012` | `1020` | `1028` | `1036` | `1044` |
| **Destructive** | `1018` | `1026` | `1034` | `1042` | `1050` |

- **Production Styling**: Pill (`radius: 999px`) or `12px`, `Satoshi 14px Bold`, Primary Light `#C87A2B` (`#FFFFFF` text) / Dark `#E09142` (`#12100E` text), Destructive `#DC2626`.

#### 1.2 `Icon Button` — ComponentSet `871` (`x=860, y=180`, `248 × 80`)
- `850`: `Variant=Primary, Shape=Rounded` (`40 × 40`)
- `852`: `Variant=Outline, Shape=Rounded` (`40 × 40`)
- `854`: `Variant=Ghost, Shape=Circle` (`40 × 40` — Back arrow circle on sub-screens)
- `856`: `Variant=Destructive, Shape=Circle` (`40 × 40` — Delete / close action)

#### 1.3 `Floating Action Button (FAB · Light)` — Component `47850` (`x=860, y=320`, `96 × 80`)
- `47851`: `48 × 48px`, `cornerRadius: 999`, `fill: #C87A2B`, centered `+` (`Satoshi 22px Bold #FFFFFF`).
- **Used on**: `M4` (Add more dishes), `A2` (New walk-in booking), `A13` (Add menu item), `A17` (Create voucher).

---

### Section 02 · Form Inputs & Controls (`y=580`)

#### 2.1 `Input Field` — ComponentSet `187` (`x=60, y=640`, `1060 × 123`)
| Variant Node | State | Size | Sample Copy / Behavior |
| :--- | :--- | :--- | :--- |
| `170` | `Default` | `240 × 61` | Label `Full Name`, placeholder `e.g. Alex Rivera` |
| `174` | `Focus` | `240 × 63` | Active `2px` border ring, filled value `Alex Rivera` |
| `178` | `Error` | `240 × 83` | Red `#DC2626` border + inline error `Please enter a valid email address` |
| `183` | `Disabled` | `240 × 61` | Muted surface, read-only `Booking Code: DB-2026-8412` |

#### 2.2 `Search Input` — ComponentSet `925` (`x=60, y=828`, `580 × 84`)
- `874` (`State=Empty`, `260 × 44`): placeholder `Search menu, table, or code...`
- `879` (`State=Filled`, `260 × 44`): active query `Wagyu Ribeye` + clear button

#### 2.3 `Number Stepper` — ComponentSet `926` (`x=700, y=828`, `250 × 84`) · **LIVE: 36 instances**
- `883` (`State=Default`, `123 × 44`, **36 instances**): `-` / `01` / `+` pill counter used in `M3`, `M4`, `A7`.
- `889` (`State=MinReached`, `96 × 36`): disabled `-` at quantity `1`.

#### 2.4 `Select Trigger` — ComponentSet `927` (`x=60, y=976`, `740 × 84`) · **LIVE: 72 instances**
- `895` (`State=Placeholder`, `220 × 44`): `Select dining area...` + chevron-down.
- `898` (`State=Filled`, `220 × 44`, **72 instances**): `VIP Lounge (8 seats)` + chevron-down (triggers Date, Time Slot, Area, Table, Discount Type, Target Guest overlays).
- `901` (`State=Error`, `220 × 44`): red border validation state `Select time slot`.

#### 2.5 `Textarea` — Component `904` (`x=860, y=976`, `300 × 88`)
- `905` Placeholder: `Dietary notes, allergies, or birthday requests...` · `906` Counter: `0 / 200` (enlarged height on Tablet/Laptop `M4c`, `M18d`, `A14`, `A15`).

#### 2.6 `Radio Button` (`929`, `x=60, y=1128`, `316 × 68`) & `Switch` (`930`, `x=436, y=1128`, `144 × 64`)
- `Radio Button`: `914` (`Unselected`, `157 × 28`), `917` (`Selected`, `96 × 28`, `#C87A2B` ring).
- `Switch`: `921` (`State=Off`, `44 × 24`), `923` (`State=On`, `44 × 24`, `#16A34A` / `#22C55E` with `20 × 20` white knob).

#### 2.7 `OTP Digit Box` — Component `47855` (`x=640, y=1128`, `244 × 72`)
- 4 Light Mode boxes (`44 × 48px`, `cornerRadius: 12`): Filled (`47856`, `47858`, `#FFFFFF`, `1.5px #C87A2B` border, `Satoshi 18px Bold`) & Empty (`47860`, `47862`, `#FAF8F5`, `1px #EDE4D8` border). Used in `M8 — OTP Verification`.

---

### Section 03 · Selection Pills, Chips & Tabs (`y=1280`)
- **`Time Slot Chip` (`194`, `x=60, y=1340`, `304 × 75`)**: `188` (`Default`, `18:30`), `190` (`Selected`, `19:00`), `192` (`Disabled`, `19:30`) — each `64 × 34px`.
- **`Filter Chip` (`952`, `x=424, y=1340`, `240 × 71`)**: `931` (`Inactive`, `119 × 30`, `Vegetarian (12)`), `933` (`Active`, `70 × 31`, `Halal`, Warm Amber fill).
- **`Tab Trigger` (`953`, `x=724, y=1340`, `403 × 75`)**: `936` (`Underline/Active`), `938` (`Underline/Inactive`), `940` (`Pill/Active`, `VIP Lounge`), `942` (`Pill/Inactive`, `Outdoor`).

---

### Section 04 · Status, Badges & Data Display Atoms (`y=1495`)
- **`Status Badge` (`169`, `x=60, y=1555`, `759 × 63`)** — 7 semantic pill badges (`height: 24px`):
  - `148` `Available` (`75×24`) · `151` `Reserved` (`76×24`) · `154` `Occupied` (`79×24`) · `157` `Pending` (`70×24`) · `160` `Paid` (`49×24`) · `163` `Expired` (`67×24`) · `166` `Cancelled` (`81×24`).
- **`2D Table Node` (`303`, `x=60, y=1682`, `636 × 112`)** — 6 interactive SVG floor map nodes:
  - `267` `Round/Available` (`72×72`, `T1 · 4 seats`, Green `#16A34A`)
  - `273` `Round/Selected` (`72×72`, `T2 · 4 seats`, Warm Amber `#C87A2B`)
  - `279` `Round/Reserved` (`72×72`, `T3 · 4 seats`, Orange `#D97706`)
  - `285` `Round/Occupied` (`72×72`, `T4 · 4 seats`, Muted Gray `#A8A29E`)
  - `291` `Square/Available` (`72×72`, `O1 · 2 seats`)
  - `297` `Rectangle/Available` (`116×72`, `V1 · 8 seats` VIP)
- **`Avatar` (`972`, `x=756, y=1682`, `128 × 80`)**: `955` (`Size=md`, `40×40`), `958` (`Size=sm`, `32×32`).
- **`Price / Currency` (`973`, `x=944, y=1682`, `319 × 67`)**: `960` (`Normal`, `Rp 50.000`), `962` (`Discount`, `Rp 145.000` + strikethrough `Rp 180.000`).
- **`Divider` (`974`, `x=60, y=1858`, `420 × 42`)**: `970` (`Solid`, `180×1`), `971` (`Dashed`, `180×2` for E-Ticket tear lines).

---

### Section 05 & 06 · Feedback, Loading, Brand & Media (`y=1980..2224`)
- **`Spinner` (`1006`, `x=60, y=2040`, `104 × 68`) · LIVE: 6 instances**: `975` (`sm`, `20×20`), `977` (`md`, `28×28`, **6 instances**).
- **`Skeleton Placeholder` (`1008`, `x=224, y=2040`, `412 × 104`)**: `983` (`TextLine`, `160×14`), `984` (`Avatar`, `40×40`), `985` (`CardBlock`, `140×64`).
- **`Image Aspect Frame` (`1010`, `x=60, y=2284`, `456 × 136`)**: `990` (`1:1`, `96×96`), `992` (`4:3`, `128×96`), `994` (`16:9`, `160×90`).
- **`Logo Mark & Wordmark` (`1011`, `x=576, y=2284`, `435 × 88`) · LIVE: 6 instances**: `996` (`IconOnly`, `40×40`), `998` (`HorizontalLight`, `154×48`, **6 instances**), `1002` (`HorizontalDark`, `155×48`).

---

## 3. Warm Espresso Dark Mode Atoms Board (Right, `x=1480`)
- **Node `48038` (`680 × 360`, `x=1480, y=120`, `#12100E` canvas, `1px #332E2B` border)**:
  - **Row 01 (`48040`)**: `Primary CTA` (`#E09142` / `#12100E`), `Outline Dark` (`#231F1D` / `#332E2B`), `Cancel / Refund` (`#DC2626`), `FAB Dark` (`48×48` `#E09142`).
  - **Row 02 (`48050`)**: `Input Dark` (`220×44`, `#2A2523`), `Search Dark` (`220×44`, pill `#2A2523`), `OTP Pair Dark` (`42×44`, active `#E09142` border / idle `#332E2B`).
  - **Row 03 (`48061`)**: `Chip Active Dark` (`#E09142`), `Chip Idle Dark` (`#231F1D`), `• Available` (`#162B1E`/`#22C55E`), `• Upcoming` (`#3B2618`/`#E09142`), `Skeleton Bar Dark` (`140×26`, `#2A2523`).
