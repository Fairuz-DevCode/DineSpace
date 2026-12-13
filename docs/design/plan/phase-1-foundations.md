# Phase 1 — Design System & Foundations

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `01 - Foundations` (8 separate top-level layers)  
**Standards Result**: [docs/design/result/foundation.md](../result/foundation.md)  
**Reference**: Tailwind CSS v4 `@theme` CSS-first configuration (Context7 `/tailwindlabs/tailwindcss.com`)

---

## 1. Variable Architecture (4 Collections)

### Collection 1: `Brand` (Primitive Tokens)
- **Typography**:
  - `typography/font-family`: `Headings = Satoshi`, `Body = Satoshi`, `Mono = ui-monospace`
  - `typography/font-weight`: `Regular (400)`, `Medium (500)`, `SemiBold (600)`, `Bold (700)`
- **Color Ramps (`100 – 800`)**:
  - `color/peach` (`#FAD7B4` @ `200`, `100: #FEF3E8` → `800: #5C3818`)
  - `color/red` (`#DC2626` @ `500`, `100: #F8D4D4` → `800: #580F0F`)
  - `color/amber` (`#D97706` @ `500`, `100: #F7E4CD` → `800: #573002`)
  - `color/green` (`#16A34A` @ `500`, `100: #D0EDDB` → `800: #09411E`)
  - `color/stone` (`#FAF8F5` @ `100` → `#1C1917` @ `800`, plus `white: #FFFFFF`, `black: #12100E`)
  - `color/blue` (`#2563EB` @ `500`, `100: #D3E0FB` → `800: #0F285E`)
- **Scale Primitives (`scale/*`)**:
  - Spacing (`4, 8, 12, 16, 24, 32, 48, 64`), Radii (`6, 8, 12, 16, 999`), Stroke (`1, 1.5, 2`), Icon (`12, 16, 20, 24, 32`), Motion (`150, 200, 300`), Z-Index (`0, 20, 30, 40, 50, 60`).

### Collection 2: `Alias` (Semantic Role Tokens — aliased to `Brand`)
- `primary/*` (`100–800`, `default` → `color/peach/200`, `hover` → `color/peach/300`)
- `neutral/*` (`100–800`, `white`, `black`)
- `success/*` (`100–800`, `default` → `color/green/500`)
- `error/*` (`100–800`, `default` → `color/red/500`)
- `warning/*` (`100–800`, `default` → `color/amber/500`)
- `information/*` (`100–800`, `default` → `color/blue/500`)
- `border-width/*` (`thin`, `medium`, `thick`) & `border-radius/*` (`sm`, `md`, `lg`, `xl`, `full`)

### Collection 3: `Mapped` (`light` & `dark` Modes — aliased to `Alias`)
- **Text**: `headings`, `body`, `muted`, `action`, `action-hover`, `disabled`, `information`, `error`, `warning`, `success`, `on-action`
- **Icons**: `default`, `action`, `action-hover`, `disabled`, `information`, `error`, `warning`, `success`, `on-action`
- **Surface**: `page`, `default`, `muted`, `action`, `action-hover`, `success`, `warning`, `error`, `info`
- **Borders**: `default`, `focus`, `action`, `error`, `warning`, `success`

### Collection 4: `Responsive` (`Desktop`, `Tablet`, `Mobile` Modes)
- `Device Size`: `Desktop = 1440`, `Tablet = 768`, `Mobile = 390`
- `H1–H6`: `Font Size`, `Line Height`, `Paragraph Spacing` per breakpoint
- `Paragraph lg / md / sm / xsm`: `Font Size`, `Line Height`, `Paragraph Spacing` per breakpoint

---

## 2. Canvas Layers on `01 - Foundations` (8 Separate Top-Level Frames)
1. `01 - Color System` — 6 vertical `800 → 100` color ramps (`Primary`, `Error`, `Warning`, `Success`, `Base / Neutral`, `Info`)
2. `02 - Typography` — `Satoshi` Display, `H1–H6`, `Body`, `Caption`
3. `03 - Spacing & Layout Grid` — `4–64px` scale + Mobile (4-col) / Tablet (8-col) / Desktop (12-col)
4. `04 - Elevation & Shadows` — `shadow-sm`, `shadow-md`, `shadow-lg` + `backdrop-blur`
5. `05 - Border Radius & Stroke` — `6px`, `8px`, `12px`, `16px`, `full` + `1px`, `1.5px`, `2px`
6. `06 - Iconography & Imagery` — `lucide-react` (`12–32px`, `1.5px/2px`) + `16:9`, `4:3`, `1:1`
7. `07 - Motion & Transitions` — `150ms` snappy, `200ms` default, `300ms` modal/drawer
8. `08 - Z-Index Scale` — `base (0)`, `dropdown (20)`, `sticky (30)`, `overlay (40)`, `modal (50)`, `toast (60)`
