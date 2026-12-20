# Phase 3 Plan — Molecules (`03 - Molecules`)

> **Target File**: `.figcraft/dinebook.figcraft` · Page `03 - Molecules` (Page ID `1053`)
> **Methodology**: Strict Atomic Design — every Molecule composes `02 - Atoms` into a domain-specific functional unit actually used on Pages 5, 6, and 7.

---

## 1. Strategic Objectives
1. **Zero Orphaned Instances Guarantee (216 Live Instances Protected)**:
   - Protect all **5 live-instance Molecule masters** driving Pages 5, 6, and 7:
     1. `Top Navigation Bar / Mobile` (`1105`) — **102 instances**
     2. `Segmented Tab Switcher` (`1109`) — **48 instances**
     3. `Visual Category Bar` (`5977`) — **24 instances**
     4. `Search Bar Pill` (`5995`) — **24 instances**
     5. `Alert Inline Banner` (`1229`) — **18 instances**
2. **Prune Dead Boilerplate (9 Molecules Removed)**:
   - Remove molecules with **0 usage** in DineSpace: `Password Strength Field`, `Top Navigation Bar / Desktop`, `Breadcrumb Trail`, `Pagination Controls`, `Timeline Activity Item`, `Rating Summary Block`, `Toast Notification`, `Confirmation Prompt Box`, `Time Slot Picker Grid`.
3. **Add 4 Production DineSpace Molecules**:
   - `Sticky Bottom Summary Bar` (`440 × 72px`) — unified bottom checkout/selection bar used across Menu (`M2`, `A6`), Cart (`M4`, `A7`), Floor Map (`M5`, `A8`), and Reschedule (`M16–M16d`).
   - `Booking List Card` (`336 × 108px`) — 3-row booking card used in 1-col Mobile and 2-col Tablet/Laptop grids (`M14`, `A2`).
   - `Voucher Card (Client & Admin)` (`360 × 88px`) — left `64×64` Warm Amber discount badge (`15% OFF`), promo code & rules, right radio (Client `M4b`/`M18c`) or toggle switch (Admin `A17`).
   - `Menu Stock Toggle Row` (`336 × 76px`) — dish `48×48` thumbnail, title, price/status, and live green stock switch (`A13`).
4. **Layout Hygiene & Light/Dark Separation**:
   - Eliminate all legacy component collisions (`Visual Category Bar` & `Search Bar Pill` previously stacked on top of Section 04).
   - Enforce `60px` clearance under every section header (`01`–`05`) and `68px` row spacing on the **left** (`x=60..1518` Light Mode), with **Warm Espresso Dark Mode Molecules** cleanly separated on the **right** (`x=1720`).

---

## 2. Planned Molecular Composition Map

| Section | Molecule | Composed From (`02 - Atoms`) | Responsive Behavior (Mobile → Tablet → Laptop) |
| :--- | :--- | :--- | :--- |
| **01 · Forms** | `Form Field Group` | Label + `Select Trigger` / `Input Field` + Helper | Full width (`358px` / `428px` / `708px`) |
| **01 · Forms** | `Search Bar with Filter` | `Search Input` + `Icon Button` | `358px` Mobile → `688px` Tablet → `1072px` Laptop |
| **01 · Forms** | `Phone Number Input Group` | Label + `+62` Prefix + `Input Field` + Helper | Full width inside Auth / Profile / Walk-in forms |
| **01 · Forms** | `Search Bar Pill` (**LIVE 24**) | Search Icon + Pill Container + Placeholder | `358px` Mobile → `688px` Tablet → `1072px` Laptop |
| **01 · Forms** | `Promo Code Input` | Label + `Input Field` + `Button` (`Apply`) + Helper | Full width on `M4b`, `M18c`, `A7b` |
| **01 · Forms** | `File Upload Dropzone` | Icon Box + Title + Hint + `Button` (`Choose File`) | Stacked Mobile → Left Photo Card (`240px` Tablet / `340px` Laptop) |
| **02 · Nav/Tabs** | `Top Navigation Bar / Mobile` (**LIVE 102**) | `Icon Button` (Back `38×38`) + Page Title | Full-width header with consistent L/R margins (`16/40/64px`) |
| **02 · Nav/Tabs** | `Segmented Tab Switcher` (**LIVE 48**) | 3–4× `Tab Trigger` inside pill track | `Indoor / Outdoor / VIP` (`M5`, `M16`, `A8`) |
| **02 · Nav/Tabs** | `Filter Chip Bar` | 5–6× `Filter Chip` + optional Reset | Horizontal scroll Mobile → inline row Tablet/Laptop |
| **02 · Nav/Tabs** | `Visual Category Bar` (**LIVE 24**) | 5× circular `54×54` dish photos + labels | `Wagyu · Seafood · Dessert · Drinks · Snack` (`M1`) |
| **02 · Nav/Tabs** | `Sticky Bottom Summary Bar` | Stacked `Price / Currency` or Table Info + `Button` | Horizontal `spaceBetween` across Mobile, Tablet, Laptop |
| **03 · Cards** | `KPI Summary Card` | Label + Hero Metric + `Status Badge` | 2-col Mobile/Tablet → 2×2 Desktop (`A1`) |
| **03 · Cards** | `Menu Pre-order Card` | `Image Aspect Frame` (`1:1`) + Title/Desc + `Price` + `Number Stepper`/`+` | 1-col Mobile → 2-col Tablet → 3-col Laptop (`M2`, `A6`) |
| **03 · Cards** | `User Profile Row` | `Avatar` + Name/Email + `Status Badge` / Chevron | Full width inside Profile cards (`M18`, `A16`) |
| **03 · Cards** | `Key-Value Summary Row` | Left label (`12–13px`) + Right value (`14px Bold`) | Used inside Order Summary, Payment, Deposit, Booking Detail |
| **03 · Cards** | `Booking List Card` | Guest Name + Status Dot + Schedule Meta + Code + `Price` | 1-col Mobile → 2-col Tablet & Laptop (`M14`, `A2`) |
| **03 · Cards** | `Voucher Card (Client & Admin)` | `64×64` Discount Badge + Code/Terms + `Radio` / `Switch` | 1-col Mobile → 2-col Tablet & Laptop (`M4b`, `M18c`, `A17`) |
| **03 · Cards** | `Menu Stock Toggle Row` | `48×48` Thumb + Name/Price/Status + `Switch` | 1-col Mobile → 2-col Tablet & Laptop (`A13`) |
| **04 · Feedback** | `Alert Inline Banner` (**LIVE 18**) | Info Icon + Policy Copy (`H-24h reschedule/cancel`) | Full width inside `M16–M16d` (`880px` focal on Laptop) |
| **04 · Feedback** | `Countdown Banner` | Clock Icon + Hold Copy + `14:59` Timer Pill | Full width inside `M10–M11c`, `A9–A10c` |
| **04 · Feedback** | `Empty State Block` | Icon (`56×56` Laptop) + Title (`24px`) + Desc (`15px`) + `Button` (`240×48`) | Centered with `paddingBottom: 72px` optical lift on Laptop |
| **04 · Feedback** | `Skeleton List Row` & `Skeleton Card` | `Skeleton Placeholder` (Avatar/Rect + TextLines) | Mirrors exact grid columns per breakpoint (`S1–S6`, `AS1–AS8`) |
| **05 · Selection** | `Selection Option Card` (Selected/Unselected) | `Radio Button` + `Price / Currency` | Payment methods (`M10`, `A9`) & Booking Type (`A5`) |
| **05 · Selection** | `Quantity & Price Line Item` | Dish Title/Unit Price + `Number Stepper` + Line Subtotal | Cart items (`M4`, `A7`) |

---

## 3. Verification Criteria
- [x] 9 unused boilerplate molecules deleted; all 216 live instances in Pages 5–7 remain valid (`0 orphaned`).
- [x] Zero bounding-box overlaps across all 36 top-level nodes on Page 3.
- [x] Pure Light Mode on left (`x=60..1518`) and Warm Espresso Dark Mode board on right (`x=1720`) with transparent wrapper frames.
