# Phase 6 Plan — Tablet Screens (`06 - Tablet (768px)`)

> **Target File**: `.figcraft/dinebook.figcraft` · Page `06 - Tablet (768px)` (Page ID `12667`)
> **Base Viewport**: `768 × 1024` (8-column responsive tablet grid)
> **Theme Parity**: Full **Light Mode (Left)** + **Warm Espresso Dark Mode (Right)**
> **Prototype Scale**: **1,162 live prototype interactions** (strict Client ↔ Admin flow isolation)

---

## 1. Strategic Tablet Objectives (`/better-interface` Standards)
1. **Spacious Tablet Ergonomics (No Stretched Mobile Cards)**:
   - Enforce uniform **`40px` left/right margin** (`688px` usable content area) and **`32px` top padding** across ALL Client & Admin screens so Tablet feels airy and intentional rather than cramped or stretched.
   - Remove harsh full-width horizontal divider hairlines on Tablet frames for cleaner open-card separation.
2. **2-Column Tablet Grid Transformation**:
   - Upgrade single-column mobile lists into crisp **2-column grids (`688px`, `16px` gutter)** across Menu Catalog (`M2–M2f`, `A6`), Pre-order Cart items (`M4`, `A7`), Vouchers (`M4b`, `M18c`, `A7b`, `A17`), Bookings (`M14–M14d`, `A2–A2f`), and Menu Stock List (`A13`).
   - Upgrade Admin Edit/Add Menu Item (`A14`, `A15`) into a **2-column horizontal form (`688px` at `x=40`)**: Left `Photo Card` (`240px` vertical with `208 × 208px` preview) + Right `Right Form Column` (`428px`: `Basic Info Card` + `Details Card`) + right-aligned `Save CTA` (`220 × 46px`).
3. **Tablet Navigation Chrome & Sticky Action Bars**:
   - **Primary Tab Screens**: Centered Floating Bottom Nav (`480 × 58px` pill) for Client (3 tabs) and Admin (5 tabs).
   - **Sub-Screens**: Full-width top header (`Back Arrow + Page Title` aligned to `40px` L/R margin).
   - **Walk-in Reservation (`A8`, `A8b`, `A8c`)**: Horizontal `spaceBetween` bottom bar (`padding: [16, 40, 24, 40], y=936`) with stacked `Summary Row` left + `220 × 48px` `Confirm Reservation` CTA right (matching Laptop).
   - **Reschedule (`M16`, `M16b`, `M16c`, `M16d`)**: Unified horizontal `spaceBetween` sticky bar (`M2 Selected Info` left + `"Reschedule"` `136 × 44px` CTA right); compact Calendar Date Picker overlay wired to Date dropdown; redundant top-right date button removed.
   - **Special Request / Textareas**: Enlarged textarea height for comfortable tablet typing.
4. **Anchored Overlays & Complete Skeleton Parity**:
   - Every dropdown popup (`Date`, `Time Slot`, `Table`, `Area`, `Admin Overlays`) anchors directly beneath its trigger control.
   - All Tablet Skeletons (`S1–S6`, `AS1–AS8`) structurally mirror the upgraded 2-column Tablet grids and 2-column `A14` editor (`AS6` stripped of promo input to match Admin `A17`).

---

## 2. Planned Tablet Responsive Rules (`768px`)

| Screen Group | Mobile (`390px`) | Tablet (`768px`) Plan |
| :--- | :--- | :--- |
| **Margins & Top Rhythm** | `16px` L/R · `16px` top | `40px` L/R (`688px`) · `32px` top · zero full-width dividers |
| **Bottom Navigation** | `358 × 58px` pill | `480 × 58px` centered pill |
| **Menu & Bookings (`M2`, `A6`, `M14`, `A2`, `A13`)** | 1-col list | 2-col card grid (`688px`, `16px` gutter) + `48×48` FAB |
| **Pre-order Cart (`M4`, `A7`)** | Stacked list + bottom bar | 2-col cart items grid + unified bottom summary, promo, notes & sticky bar |
| **Vouchers (`M4b`, `M18c`, `A7b`, `A17`)** | 1-col list | 2-col voucher grid (`A17` Admin has NO promo input) |
| **Edit / Add Menu Item (`A14`, `A15`)** | 1-col stacked | 2-col (`240px` Photo Card `208×208` + `428px` Form Col) + `220×46` right Save CTA |
| **Walk-in Floor Map (`A8–A8c`)** | Stacked bottom bar | Horizontal `spaceBetween` (`y=936`, Summary left + `220×48` CTA right) |
| **Booking Detail (`A3`, `A4`) & Payment (`M10–M12`, `A9–A11`)** | `358px` full | Centered focal cards (`540px–688px`) beneath full-width `688px` header |
| **Reschedule (`M16–M16d`)** | Horizontal sticky bar | `688px` focal floor map + `M2 Selected Info` + `"Reschedule"` (`136×44`) CTA |
| **Skeletons (`S4`, `S5`, `AS2–AS8`)** | 1-col shimmer | Mirrors 2-col grids (`S4`, `S5`, `AS2`, `AS4` 4-card, `AS5`, `AS6`, `AS7`), `540px` `AS3`, 2-col `AS8` |

---

## 3. Verification Criteria
- [x] Uniform `40px` L/R margin and `32px` top padding verified across all 264 Tablet screens (Light & Dark).
- [x] Zero stretched forms or detached dropdown overlays.
- [x] All Tablet Skeletons (`S4`, `S5`, `AS2–AS8`) synced with 2-column layouts.
- [x] All 1,162 prototype interactions preserve strict Client/Admin isolation.
