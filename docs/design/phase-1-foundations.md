# Phase 1 — Design System & Foundations

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `01 - Foundations`  
**Standards Source**: [docs/foundation/design-system.md](../foundation/design-system.md)  
**Reference**: Tailwind CSS v4 `@theme` CSS-first configuration (Context7 `/tailwindlabs/tailwindcss.com`)

---

## Scope in FigCraft (`01 - Foundations`)
1. **Color System**:
   - **Brand / Accent**:
     - `--color-accent`: `#E0533C` (Warm terracotta-crimson — Primary CTA, active radio/checkbox/switch, selected states)
     - `--color-accent-gradient`: `linear-gradient(135deg, #E0533C 0%, #F2A33A 100%)` (Hero CTA & primary highlights)
     - `--color-accent-hover`: `#C8422C` (Deeper terracotta — primary button hover state)
     - `--color-accent-fg`: `#FFFFFF` (Crisp white text/icons on primary accent for sharp WCAG contrast)
     - `--color-accent-soft`: `#FDE8D7` / `#FAD7B4` (Soft badge background, selected time slot chip, active tab pill with `#8F2D1C` or `#1C1917` text)
     - `--color-accent-subtle`: `#FBF3EB` (Subtle surface highlight)
   - **Neutral Light & Dark Mode Tokens**: Light (`#FAF8F5`, `#FFFFFF`, `#F3EFEA`, `#1C1917`, `#6B625B`, `#E6DFD6`) & Dark (`#12100E`, `#1C1917`, `#292524`, `#FAF8F5`, `#A8A29E`, `#3F3A36`).
   - **Semantic**: `Success #16A34A`, `Warning #D97706`, `Danger #DC2626`, `Info #2563EB`.
2. **Typography**: **Satoshi** (`Display`, `H1–H6`, `Body`, `Caption` with weight, line-height, letter-spacing).
3. **Spacing & Layout Grid**: `4, 8, 12, 16, 24, 32, 48, 64` px scale + Mobile (4-col) / Tablet (8-col) / Desktop (12-col) specs.
4. **Elevation & Shadows**: `shadow-sm`, `shadow-md`, `shadow-lg` + backdrop blur.
5. **Border Radius & Stroke**: `6px`, `8px`, `12px`, `16px`, `full` + `1px`, `1.5px`, `2px` strokes.
6. **Iconography & Imagery**: `lucide-react` (`16/20/24px`, `1.5px/2px` stroke) + `16:9`, `4:3`, `1:1` aspect ratios.
7. **Motion & Transitions**: `150ms` hover, `200ms` state, `300ms` modal.
8. **Z-Index Scale**: `base (0)`, `dropdown (20)`, `sticky (30)`, `overlay (40)`, `modal (50)`, `toast (60)`.
