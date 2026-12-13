# Phase 2 — Atoms Result (`02 - Atoms`)

**FigCraft File**: `.figcraft/dinebook.figcraft` (`02 - Atoms`, page id `132`)  
**Plan Reference**: [phase-2-atoms.md](../plan/phase-2-atoms.md)  
**Foundation Tokens Used**: `Mapped` (`Surface/*`, `Text/*`, `Icons/*`, `Borders/*`), `Alias` (`border-radius/md|full`, `success/800`, `error/default`, `warning/default`, `neutral/300`)

---

## Implemented Atoms by Category

1. **01 · Action & Trigger Atoms**
   - `Button` (`1052`) — 4×5 state matrix: `Ghost | Outline | Primary | Destructive` × `Default | Hover | Focused | Pressed | Disabled` (44px pill, bound to `border-radius/full`, `Surface/*`, `Borders/*`, focus rings, and `innerShadow` pressed states)
   - `Icon Button` (`871`) — `Variant=Primary | Outline | Ghost | Destructive` × `Shape=Rounded | Circle` (40×40px, bound to `border-radius/md` & `border-radius/full`)
   - `Link / Anchor` (`872`) — `Tone=Primary | Neutral | Muted` (with external arrow icon)
   - `Copy Button` (`873`) — `State=Idle | Copied` (4.5:1+ contrast with `success/800` on `Surface/success`)

2. **02 · Form Inputs & Controls**
   - `Input Field` (`187`) — `Default`, `Focus`, `Error`, `Disabled`
   - `Search Input` (`925`) — `State=Empty` (with `⌘K` hint) | `State=Filled`
   - `Number Stepper` (`926`) — `State=Default | MinReached` (compact `36px` height, `28×28` `-`/`+` buttons, `gap: 10`, numeric value `"2"`/`"1"`)
   - `Select Trigger` (`927`) — `State=Placeholder | Filled | Error`
   - `Textarea` (`904`) — Multi-line dietary/special request field with `0 / 200` character counter
   - `Checkbox` (`928`) — `State=Unchecked | Checked`
   - `Radio Button` (`929`) — `State=Unselected | Selected`
   - `Switch` (`930`) — `State=Off | On` (44×24px)

3. **03 · Selection Pills, Chips & Navigation Atoms**
   - `Time Slot Chip` (`194`) — `Default`, `Selected`, `Disabled`
   - `Filter Chip` (`952`) — `State=Inactive | Active` (removable tag)
   - `Tab Trigger` (`953`) — `Style=Underline | Pill` × `State=Active | Inactive` (transparent `fill: none` on `Pill + Inactive`)
   - `Pagination Item` (`954`) — `State=Active | Default`
   - `Breadcrumb Item` (`948`) — `Home / Floor Plan`

4. **04 · Status, Badges & Data Display Atoms**
   - `Status Badge` (`169`) — `Available`, `Reserved`, `Occupied`, `Pending`, `Paid`, `Expired`, `Cancelled`
   - `2D Table Node` (`303`) — Top-down architectural furniture (`Round`, `Square`, `Rectangle` × `Available | Selected | Reserved | Occupied`) with per-seat chairs (`4` chairs on Round, `2` on Square, `8` on Rectangle)
   - `Avatar` (`972`) — `Size=md (40px) | sm (32px)` with online presence dot
   - `Price / Currency` (`973`) — `Variant=Normal | Discount` (IDR formatting)
   - `Rating Star & Score` (`965`) — 5-point star icon + `4.9 (128)`
   - `Kbd Badge` (`968`) — `⌘K` shortcut chip
   - `Divider` (`974`) — `Style=Solid | Dashed`

5. **05 · Feedback, Loading & Overlay Atoms**
   - `Spinner` (`1006`) — `Size=sm | md`
   - `Progress Bar` (`1007`) — `Tone=Primary | Success`
   - `Skeleton Placeholder` (`1008`) — `Shape=TextLine | Avatar | CardBlock`
   - `Tooltip` (`1009`) — `Theme=Dark | Light`

6. **06 · Media & Layout Primitives**
   - `Image Aspect Frame` (`1010`) — `Ratio=1:1 | 4:3 | 16:9` (`1px` `Borders/default` outline, `12px` radius)
   - `Logo Mark & Wordmark` (`1011`) — `Variant=IconOnly | HorizontalLight | HorizontalDark`

---

## Verification Summary
- **`design.audit` (`Mapped: light`, `scope: page`)**: **0 `high` findings** after contrast & layout fixes (`Copy Button / State=Copied` bound to `success/800`, `Breadcrumb Item / Sep` bound to `Text/muted`, `Textarea` repositioned to `y: 620` to eliminate overlap with `Number Stepper`).
