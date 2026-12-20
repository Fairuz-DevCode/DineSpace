# Phase 4 Plan — Organisms (`04 - Organisms`)

> **Target File**: `.figcraft/dinebook.figcraft` · Page `04 - Organisms` (Page ID `1312`)
> **Methodology**: Complete screen-level organisms assembled from `02 - Atoms` and `03 - Molecules`, strictly matching the real Client & Admin screens on Pages 5, 6, and 7.

---

## 1. Strategic Objectives
1. **Prune 14 Unused Boilerplate Organisms**:
   - Remove every generic template organism that does NOT exist in DineSpace: `Mobile Bottom Tab Bar` (duplicate of `Floating Bottom Nav`), `Footer Section`, `Activity Feed Panel`, `Advanced Data Table`, `Multi-Step Booking Wizard`, `Authentication Card`, `Settings Section Form`, `Hero Banner Section`, `Filterable Catalog Grid`, `Kanban Waitlist Board`, `Slide-Over Detail Sheet`, `Command Palette`, and 2 orphan unnamed instances.
2. **Document All Core DineSpace Organisms (16 Active Masters)**:
   - Add 5 essential production organisms that were previously missing from Page 4:
     1. `Desktop Left Sidebar (240px Dark)` (`#12100E`, `#E09142` active pill, transparent idle rows).
     2. `Pre-order Cart Split Layout (Desktop)` — Light & Dark (`2-column` items left + order summary/promo right + `+` FAB, matching `M4` & `A7` on Laptop).
     3. `Menu Item Editor (2-Column Form)` — Left Photo Card + Right Basic Info & Details Cards + right-aligned `Save Changes` CTA, matching `A14` & `A15` on Tablet (`688px`) & Laptop (`1072px`).
     4. `QR Check-in Scanner Card` (`A12` dark viewfinder with `#E09142` reticle + manual `DB-2026-8412` fallback input).
     5. `Compact Calendar Date Picker Overlay` — Light & Dark (replacing oversized full-screen date sheets across `M5`, `M16–M16d`, `A8–A8c`).
3. **Strict Light/Dark Spatial Separation**:
   - **Left Zone (`x=60..1400`)**: 100% pure Light Mode organisms across 5 non-overlapping sections (`64px` clearance below every section header).
   - **Right Zone (`x=1760+`)**: 100% pure Warm Espresso Dark Mode organisms (`Desktop Left Sidebar 240px Dark`, `QR Check-in Scanner Card`, `Pre-order Cart Split Dark`, `Compact Calendar Overlay Dark`).

---

## 2. Planned Organism Architecture & Screen Mapping

| Section | Organism | Target Viewports | Primary Screens Served |
| :--- | :--- | :--- | :--- |
| **01 · Chrome** | `Desktop Left Sidebar (240px Light & Dark)` | Laptop (`1440px`) | All 258 Laptop Client & Admin screens |
| **01 · Chrome** | `Floating Bottom Nav` | Mobile (`358×58`), Tablet (`480×58`) | Client (`M1`, `M14`, `M18`) & Admin (`A1`, `A2`, `A12`, `A13`, `A16`) |
| **02 · Discovery** | `Hero Branch Auto-Carousel` | Mobile / Tablet / Laptop | `M1`, `M1d–M1f` (Senopati, Kemang, PIK2) |
| **02 · Discovery** | `Interactive 2D Floor Map` | Mobile / Tablet / Laptop (`880px` focal) | `M5–M5d`, `M16–M16d`, `A8–A8c` |
| **02 · Discovery** | `Pre-order Cart Split Layout` (Light & Dark) | Laptop (`1072px` split) | `M4`, `A7` (and `S4`, `AS5` skeletons) |
| **03 · Checkout** | `Checkout & Payment Summary Card` | Mobile / Tablet / Laptop (`880px` focal) | `M6`, `M10–M11c`, `A9–A10c` |
| **03 · Checkout** | `Digital Receipt / Ticket Card` | Mobile / Tablet / Laptop (`880px` focal) | `M12`, `M13`, `M15`, `M17`, `A11` |
| **04 · Admin** | `KPI Overview Grid` | Mobile / Tablet / Laptop (`1072px` 2×2) | `A1 — Dashboard` (and `AS1`) |
| **04 · Admin** | `Analytics Chart Card` | Mobile / Tablet / Laptop | `A1 — Dashboard` (Daily Revenue Mon–Sun) |
| **04 · Admin** | `Menu Item Editor (2-Column Form)` | Tablet (`688px`) & Laptop (`1072px`) | `A14`, `A15` (and `AS8` skeleton) |
| **04 · Admin** | `QR Check-in Scanner Card` | Mobile / Tablet / Laptop | `A12 — QR Ticket Scanner` |
| **05 · Overlays** | `Modal Dialog` | Mobile / Tablet / Laptop | Midtrans Snap, `M15b`, `M18b2`, `A14b`, `A16b` |
| **05 · Overlays** | `Compact Calendar Date Picker Overlay` (Light & Dark) | Mobile / Tablet / Laptop | `M5f`, `M16–M16d`, `A8–A8c`, `Admin Overlay — Date` |

---

## 3. Verification Criteria
- [x] 14 unused boilerplate organisms permanently deleted.
- [x] Zero bounding-box overlaps across all 27 top-level nodes on Page 4 (including `26px` purple component title labels).
- [x] All Dark Mode organisms isolated on the right (`x=1760+`) with transparent (`fill: none`) wrapper frames.
