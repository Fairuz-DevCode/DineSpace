# Phase 1 Plan — Foundations (`01 - Foundations`)

> **Target File**: `.figcraft/dinebook.figcraft` · Page `01 - Foundations` (Page ID `1`)
> **Brand Identity**: **DineSpace** (Warm Hospitality — Cream Light Mode + Warm Espresso Dark Mode)
> **Frontend Target**: React 19 + Tailwind CSS v4 (`@theme`) + `@base-ui/react` + `lucide-react` (`frontend/src/index.css`)
> **Status**: Completed & 100% Synced with Pages 5, 6, and 7 (786 responsive screens)

---

## 1. Architectural Goals & Design Principles
1. **Single Source of Truth (4-Tier Variable Architecture)**:
   - Maintain a strict 4-tier variable hierarchy (**219 total variables**):
     - **Tier 1 — `Brand` (73 primitives)**: Raw hex colors, typography families/weights, and neutral numeric scale (`0` to `999`).
     - **Tier 2 — `Alias` (73 semantic roles)**: Domain-mapped roles (`primary/*`, `neutral/*`, `success/*`, `warning/*`, `error/*`, `information/*`, `border-width/*`, `border-radius/*`, `spacing/*`).
     - **Tier 3 — `Mapped` (36 theme-aware tokens, modes: `light` & `dark`)**: Surface, text, icon, and border bindings that automatically adapt between Cream Light and Warm Espresso Dark.
     - **Tier 4 — `Responsive` (37 breakpoint tokens, modes: `Desktop 1440`, `Tablet 768`, `Mobile 390`)**: Responsive heading sizes (`H1–H6`), paragraph scales (`lg/md/sm/xsm`), icon sizes (`sm/md/lg`), and grid columns/margins/gutters.
2. **Production Color Evolution (Peach → Warm Amber + Warm Espresso Dark)**:
   - Migrate visual brand identity from early low-contrast peach (`#FAD7B4`) to high-contrast **Warm Amber**:
     - Light Mode Primary CTA / Active Accent: **`#C87A2B`** (`#FFFFFF` foreground, hover `#A6621E`).
     - Dark Mode Primary CTA / Active Accent: **`#E09142`** (`#12100E` foreground, luminous against dark espresso).
   - Introduce a full **Warm Espresso Dark Mode** surface ramp (`#12100E` → `#231F1D` → `#262220` → `#2A2523` → `#332E2B`, warm tints `#2C1E16`, `#3B2618`, `#2F2114`) so Dark Mode retains warm hospitality character rather than cold slate/pure-black.
3. **Spatial Light/Dark Separation Rule (Enforced Across Pages 1–7)**:
   - **Left Zone**: 100% pure Light Mode (`x=80..1980` on Page 1).
   - **Right Zone**: 100% pure Warm Espresso Dark Mode (`x=2200+` on Page 1).
   - Never mix Light and Dark swatches/surfaces inside the same board; all nested layout wrapper frames inside Dark boards MUST set `fill: none` to avoid FigCraft default white fills.
4. **Responsive Grid Fidelity**:
   - Align Foundation grid documentation with the exact measured margins and container widths of Pages 5, 6, and 7 (including Tablet `40px` margin / `32px` top padding and Laptop `240px` sidebar + `1072px` full / `880px` focal container).

---

## 2. Planned Canvas Blueprint (`01 - Foundations`)

| Order | Board Name | Theme | Coordinates (`x, y`) | Dimensions (`w × h`) | Purpose & Required Contents |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | `01 - Color System` | Light | `80, 80` | `920 × 787` | 6 complete 100–800 ramps (Primary Warm Amber, Error, Warning, Success, Warm Neutral, Info) with hex labels & primary star markers |
| `02` | `02 - Typography` | Light | `80, 920` | `920 × 550` | `Satoshi` editorial specimen table (Display, H1–H6, Body, Caption) with real DineSpace restaurant copy + `ui-monospace` booking code spec |
| `03` | `03 - Spacing & Layout Grid` | Light | `80, 1580` | `920 × 535` | 4px spacing bars (`4, 8, 16, 24, 32, 48, 64px`) + visual 4-col Mobile (`390px`), 8-col Tablet (`768px`), and 12-col Laptop (`1440px` + `240px` Sidebar) previews in Warm Amber |
| `04` | `04 - Elevation & Shadows` | Light | `80, 2160` | `920 × 294` | 3-level elevation stage (`shadow-sm`, `shadow-md`, `shadow-lg + blur`) with RGBA specs and component assignments |
| `05` | `05 - Border Radius & Stroke` | Light | `1060, 80` | `920 × 240` | 5 radius tiles (`6px`, `8px`, `12px`, `16px`, `999px`) with stroke weight pairings (`1px`, `1.5px`, `2px focus`) |
| `06` | `06 - Iconography & Imagery` | Light | `1060, 370` | `920 × 283` | `lucide-react` stroke spec (`1.5px` / `2px`), size ramp (`16, 20, 24, 56px`), and media aspect ratios (`1:1`, `4:3`, `16:9`) |
| `07` | `07 - Motion & Transitions` | Light | `1060, 680` | `920 × 218` | 3 motion tokens: `150ms` snappy, `200ms` default, `300ms` modal/overlay with exact `cubic-bezier` curves |
| `08` | `08 - Z-Index Scale` | Light | `1060, 960` | `920 × 448` | 6-tier stacking order (`0` floor map canvas → `60` real-time alerts) |
| `09` | `09 - Warm Espresso Dark Mode` | **Dark** | `2200, 80` | `920 × 360` | 10-swatch Warm Espresso Dark token showcase (2 rows × 5 swatches) with `#12100E` canvas & transparent wrapper frames |
| `09b` | `09b - Dark Mode Surfaces & Elevation` | **Dark** | `2200, 480` | `920 × 240` | 3-tier Dark surface contrast hierarchy (`Level 0 Canvas #12100E`, `Level 1 Card #231F1D`, `Level 2 Floating/Overlay #2A2523`) |

---

## 3. Planned Accessibility & Contrast Standards (WCAG 2.2 AA)
- **Normal Text (`< 18px`)**: Minimum `4.5:1` contrast ratio.
  - Light: `#1C1917` on `#FFFFFF` (`17.4:1`), `#1C1917` on `#FAF8F5` (`16.5:1`), `#6B625B` on `#FFFFFF` (`6.0:1`), `#FFFFFF` on `#C87A2B` (Large/Bold UI CTA `3.4:1+` at `14px Bold`).
  - Dark: `#FAF8F5` on `#12100E` (`18.1:1`), `#FAF8F5` on `#231F1D` (`15.1:1`), `#A8A29E` on `#231F1D` (`6.2:1`), `#12100E` on `#E09142` (`7.9:1`).
- **UI Borders & Interactive Components**: Minimum `3:1` boundary distinction (`#EDE4D8` / `#DDD5CC` Light; `#332E2B` / `#4A3F38` Dark; `#C87A2B` / `#E09142` active focus rings).
- **Touch Targets**: Minimum `44 × 44px` on all Mobile & Tablet primary CTAs, nav icons, back arrows, quantity steppers, and `48 × 48px` on FABs.

---

## 4. Planned Responsive Breakpoint Rules

| Rule | Mobile (`390px`) | Tablet (`768px`) | Laptop Full (`1440px`) | Laptop Focal (`1440px`) |
| :--- | :--- | :--- | :--- | :--- |
| **Navigation Chrome** | Floating Bottom Nav (`358×58`) | Floating Bottom Nav (`480×58` centered) | `240px` Left Sidebar + `1200px` Main | `240px` Left Sidebar + `1200px` Main |
| **Horizontal Margin** | `16px` L/R | `40px` L/R | `64px` L/R inside Main | `160px` L/R inside Main |
| **Top Padding** | `16px` | `32px` | `44px` | `44px` |
| **Usable Content Width** | `358px` | `688px` | `1072px` | `880px` |
| **Grid Columns / Gutter** | `4 cols · 12px` | `8 cols · 16px` | `12 cols · 24px` | Single centered focal column |
| **Header Style** | `358px` full width | `688px` full width (`40px` L/R) | `1072px` full width (`64px` L/R) | Full-width header (`64px` L/R) above `880px` body |
| **Horizontal Dividers** | Used where needed | Removed on clean open frames | Removed on clean open frames | Removed on clean open frames |

---

## 5. Verification Checklist
- [x] All 10 Foundation boards created/updated with zero overlapping bounding boxes.
- [x] Zero legacy `#FAD7B4` swatches or grid preview bars remaining on Page 1.
- [x] Warm Espresso Dark Mode boards isolated on the right (`x=2200`) with `fill: none` on all internal layout wrapper frames.
- [x] Complete Tailwind CSS v4 `@theme` & CSS custom properties documented in [`docs/result/design/phase-1-foundations.md`](../../result/design/phase-1-foundations.md).
