# Phase 2 Plan — Atoms (`02 - Atoms`)

> **Target File**: `.figcraft/dinebook.figcraft` · Page `02 - Atoms` (Page ID `132`)
> **Methodology**: Strict Atomic Design — every atom on Page 2 MUST correspond to an actively used primitive on Pages 5, 6, and 7. Unused generic boilerplate atoms are permanently pruned.

---

## 1. Strategic Objectives
1. **Zero Orphaned Instances Guarantee**:
   - Identify and protect all **5 live-instance master components** on Page 2 that drive **252 active instances** across Pages 5, 6, and 7:
     1. `Button` (`1052`, specifically `1016` `Variant=Primary, State=Default` — **132 instances**)
     2. `Select Trigger` (`927`, specifically `898` `State=Filled` — **72 instances**)
     3. `Number Stepper` (`926`, specifically `883` `State=Default` — **36 instances**)
     4. `Logo Mark & Wordmark` (`1011`, specifically `998` `Variant=HorizontalLight` — **6 instances**)
     5. `Spinner` (`1006`, specifically `977` `Size=md` — **6 instances**)
2. **Prune Dead Boilerplate (9 Removed)**:
   - Remove atoms with **0 instances and 0 visual presence** in DineSpace: `Link / Anchor`, `Copy Button`, `Checkbox`, `Pagination Item`, `Breadcrumb Item`, `Rating Star & Score`, `Kbd Badge`, `Progress Bar`, `Tooltip`.
3. **Add Missing Production Atoms**:
   - **`Floating Action Button (FAB · Light)`** (`48 × 48px` `#C87A2B` circular `+` button used in `M4`, `A2`, `A13`, `A17`).
   - **`OTP Digit Box`** (`44 × 48px` 6-digit verification boxes with `#C87A2B` active border used in `M8`).
4. **Clean Visual Ergonomics & Light/Dark Separation**:
   - Place all **23 Light Mode Atom Masters** in 6 ordered horizontal/vertical sections on the **left** (`x=60..1263`), enforcing `60px` clearance below every section header so FigCraft's `26px` purple component title labels NEVER collide with section headers or adjacent rows.
   - Isolate **Warm Espresso Dark Mode Atoms** in a dedicated `#12100E` showcase board on the **right** (`x=1480, y=120`) with `fill: none` internal wrapper frames.

---

## 2. Planned Section Breakdown

| Section | Y Anchor | Header | Atoms & Variant Scope |
| :--- | :--- | :--- | :--- |
| **01** | `y=120` | `01 · ACTION & TRIGGER ATOMS` | `Button` (4 variants × 5 states = 20), `Icon Button` (4 variants), `Floating Action Button (FAB · Light)` |
| **02** | `y=580` | `02 · FORM INPUTS & CONTROLS` | `Input Field` (4 states), `Search Input` (2 states), `Number Stepper` (2 states), `Select Trigger` (3 states), `Textarea` (with char counter), `Radio Button` (2 states), `Switch` (2 states), `OTP Digit Box` (filled + empty) |
| **03** | `y=1280` | `03 · SELECTION PILLS, CHIPS & TABS` | `Time Slot Chip` (3 states), `Filter Chip` (2 states), `Tab Trigger` (Underline + Pill × Active/Inactive = 4) |
| **04** | `y=1495` | `04 · STATUS, BADGES & DATA DISPLAY ATOMS` | `Status Badge` (7 booking/table/payment statuses), `2D Table Node` (Round/Square/Rectangle × 4 statuses = 6), `Avatar` (`md`/`sm`), `Price / Currency` (Normal + Discount), `Divider` (Solid + Dashed) |
| **05** | `y=1980` | `05 · FEEDBACK & LOADING ATOMS` | `Spinner` (`sm`/`md`), `Skeleton Placeholder` (`TextLine`, `Avatar`, `CardBlock`) |
| **06** | `y=2224` | `06 · BRAND & MEDIA PRIMITIVES` | `Image Aspect Frame` (`1:1`, `4:3`, `16:9`), `Logo Mark & Wordmark` (`IconOnly`, `HorizontalLight`, `HorizontalDark`) |
| **Dark** | `x=1480` | `02 — Atoms · Warm Espresso Dark Mode` | Dedicated `#12100E` board showcasing Dark Primary/Outline/Destructive Buttons, Dark FAB (`#E09142`), Dark Inputs/Search/OTP (`#2A2523`), Dark Chips, Dark Badges, and Dark Skeleton Shimmer |

---

## 3. Component Engineering Contract (`frontend/src/components/ui/`)
- Every interactive atom wraps `@base-ui/react` primitives for WCAG 2.2 keyboard navigation, focus rings (`focus-visible:ring-2`), and ARIA attributes.
- Every atom accepts `className` override and uses semantic CSS variables (`--color-accent`, `--color-surface`, `--color-border`, `--color-text`) so Light ↔ Warm Espresso Dark switching requires zero prop duplication.

---

## 4. Verification Criteria
- [x] 9 unused boilerplate atoms deleted; 0 instances orphaned in Pages 5–7 (`252/252` valid).
- [x] Zero bounding-box overlaps across all 32 top-level nodes on Page 2 (including `26px` purple label clearance).
- [x] Light Mode (`x=60..1263`) and Warm Espresso Dark Mode (`x=1480`) cleanly separated.
