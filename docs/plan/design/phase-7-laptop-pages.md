# Phase 7 Plan — Laptop Screens (`07 - Laptop (1440px)`)

> **Target File**: `.figcraft/dinebook.figcraft` · Page `07 - Laptop (1440px)` (Page ID `18344`)
> **Base Viewport**: `1440 × 900` (`240px` Left Sidebar + `1200px` Main Content Area)
> **Theme Parity**: Full **Light Mode (Left)** + **Warm Espresso Dark Mode (Right)**
> **Prototype Scale**: **2,490 live prototype interactions** (strict Client ↔ Admin flow isolation)

---

## 1. Strategic Laptop Objectives (`/better-interface` Standards)
1. **True Desktop App Shell (`240px` Persistent Left Sidebar + `1200px` Main)**:
   - Replace mobile/tablet bottom navigation with a persistent **`240px` Left Sidebar** (`#FFFFFF` Light / `#12100E` Warm Espresso Dark) and a **`1200px` Main Area** (`x=240..1440`) with uniform **`44px` top padding**.
   - Enforce accurate sidebar active states across every screen (e.g., Payment & Checkout flows `M10–M11c` / `A9–A10c` MUST NOT falsely highlight `Home` / `Dashboard`).
2. **Two-Tier Desktop Container System (Eliminate Stretched UI)**:
   - **Tier A — Full-Width Desktop (`1072px`, `64px` L/R padding inside Main)**:
     - `A1` Dashboard: **2×2 KPI & Analytics Grid**.
     - `M2–M2f` & `A6` Menu Catalog: **3-column dish grid** (6 cards).
     - `M4` & `A7` Pre-order Cart: **2-column desktop split** (cart items left + Order Summary & Promo right) + bottom-right `48 × 48px` `+` FAB.
     - `M14–M14d`, `A2–A2f`, `A13`, `M4b`, `M18c`, `A7b`, `A17`: **2-column desktop grids**.
     - `A14` & `A15` Edit/Add Menu Item: **`1072px` (`x=304`) 2-column form** — Left `Photo Card` (`340px`, `300 × 300px` preview) + Right `Right Form Column` (`708px`, `Basic Info` + `Details`) + right-aligned `Save CTA` (`240 × 46px`).
     - `A18` Create/Edit Voucher: **`1072px` 2-column horizontal** (`Voucher Info Card` + `Terms & Conditions Card`) + right-aligned `Save CTA` (`240 × 46px`).
     - `A16` Staff Profile & Settings: Full-width `1200px` (`x=240, padding: [44, 64, 32, 64]`).
   - **Tier B — Standardized Focal Width (`880px`, `160px` L/R padding — aligned to letter `m` in `Payment`)**:
     - Sub-screen header (`Back Arrow + Page Title`) remains full-width (`64px` L/R) while the focal body sits cleanly centered at **`880px`**:
       - Payment & Midtrans (`M10–M11c`, `A9–A10c` — 24 screens) with scaled `Total Payment` typography matching the breakdown below.
       - Booking Detail (`A3`, `A4`: `Guest Card`, `Preorder Card`, `Notes Card` = `880px`).
       - Confirmation, E-Ticket, Cancel, Deposit, Profile & Policy (`M12`, `A11`, `M17`, `M13`, `M15`, `M15b`, `M6`, `M18b`, `M18f`).
       - Floor Map & Reschedule (`M5–M5d`, `M16–M16d` — unified sticky bar with `M2 Selected Info` + `"Reschedule"` `136 × 44px` CTA).
3. **Desktop-Proportioned Empty & Error States (26 Screens: `M14e`, `E1–E7`, `AE1–AE5`)**:
   - Scale empty/error layouts for `1440px` viewports: Icon `56 × 56px`, Headline `24px Bold`, Description `15px Medium`, centered Pill CTA `240 × 48px`, with optical vertical lift (`paddingBottom: 72px` on Client).
4. **100% Laptop Skeleton Parity (`S1–S6`, `AS1–AS8`)**:
   - `S4` & `AS5`: 2-column split + `48 × 48px` FAB · `S5` & `AS6`: 2-column voucher grid (`AS6` mirrors Admin `A17` with `280 × 48px` CTA, no promo input) · `AS1`: 2×2 grid · `AS2` & `AS7`: 2-col grids · `AS3`: `880px` centered cards + `320 × 48px` CTA · `AS4`: 3-col 6-card menu grid · `AS8`: 2-col Edit Menu Item layout.

---

## 2. Planned Laptop Layout Archetypes (`1440px`)

| Archetype | Container Width | Horizontal Padding (in `1200px` Main) | Screens Covered |
| :--- | :--- | :--- | :--- |
| **Full-Width Grid / Split** | `1072px` | `64px` L/R (`44px` top) | `M1`, `M2–M2f`, `M4`, `M4b`, `M14–M14d`, `M18`, `M18c`, `A1`, `A2–A2f`, `A6`, `A7`, `A7b`, `A13`, `A14`, `A15`, `A16`, `A17`, `A18` |
| **Standardized Focal Body** | `880px` | `160px` L/R (`64px` header) | `M5–M5d`, `M6`, `M10–M11c`, `M12`, `M13`, `M15`, `M15b`, `M16–M16d`, `M17`, `M18b`, `M18f`, `A3`, `A4`, `A8–A8c`, `A9–A10c`, `A11` |
| **Desktop Empty / Error** | Centered block | `paddingBottom: 72px` lift | `M14e`, `E1–E7`, `AE1–AE5` (26 Light & Dark screens) |
| **Centered Auth / Scanner** | Focused card | Optical upper-center lift | `M0`, `M7–M9`, `A0`, `A12` |

---

## 3. Verification Criteria
- [x] Persistent `240px` Left Sidebar accurate across all 258 Laptop screens (Light & Dark).
- [x] Every focal screen locked cleanly to `880px` (`160px` L/R padding) and full-width forms locked to `1072px`.
- [x] All 26 empty/error screens proportioned to `56px` icon / `24px` title / `15px` body / `240×48` CTA.
- [x] All Laptop Skeletons (`S4`, `S5`, `AS1–AS8`) structurally synced; all 2,490 prototype interactions verified isolated.
