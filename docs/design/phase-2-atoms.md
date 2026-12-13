# Phase 2 — Atoms (Reusable Components & Variants)

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `02 - Atoms`  
**Standards Source**: [docs/atoms.md](../atoms.md)  
**Reference**: `@base-ui/react` (`Button`, `Field`, `Select.Trigger`) & `class-variance-authority`

---

## 1. Component Inventory
1. **Button** (`component.combineVariants`)
   - Variants: `Variant=Primary | Secondary | Outline | Ghost | Destructive` × `State=Default | Hover | Disabled` × `Size=Sm | Md | Lg`
   - Primary uses `#fad7b4` fill with `#241a12` text; `Sm=36px`, `Md=42px`, `Lg=48px` (mobile tap target >= 42px).
2. **Status Badge** (`component.combineVariants`)
   - Variants: `Status=Available | Reserved | Occupied | Pending | Paid | Expired | Cancelled`
   - Pill shape (`--radius-full`), 12px Medium text + 6px status dot.
3. **Input / Field** (`component.combineVariants`)
   - Variants: `State=Default | Focus | Error | Disabled`
   - Properties: `Label` (text), `Placeholder` (text), `Helper` (text).
4. **Time Slot Chip** (`component.combineVariants`)
   - Variants: `State=Default | Selected | Disabled`
   - Selected uses `#fad7b4` fill + `1.5px` `#241a12` border; displays `18:30` (30-min interval).
5. **2D Table Node (Floor Map Atom)** (`component.combineVariants`)
   - Variants: `Shape=Round | Square | Rectangle` × `Status=Available | Selected | Reserved | Occupied`
   - Properties: `TableNumber` (text, e.g. `T1`, `V1`), `Seats` (text, e.g. `4p`).

## 2. FigCraft Execution Checklist
1. Create each main component using `component.create` and combine states via `component.combineVariants`.
2. Bind dynamic text layers (`component.addProperty` + `component.bindProperty`) so Phase 3–6 use `instance.create` + `instance.setProperties`.
3. Run `design.audit` on `02 - Atoms` and capture `screenshot`.
