# Phase 2 — Atoms (Reusable Components & Variants)

**Target File**: `.figcraft/dinebook.figcraft`  
**FigCraft Page**: `02 - Atoms`  
**Standards Source**: [docs/atoms.md](../../atoms.md) & [docs/design/result/phase-1-foundations.md](../result/phase-1-foundations.md)  
**Reference**: `@base-ui/react` (`Button`, `Field`, `Select.Trigger`, `Tabs`) & `class-variance-authority`

---

## 1. Action & Trigger Atoms
- **Button**: `primary` (`#E0533C` + `#FFFFFF` text, hover `#C8422C`), `secondary`, `outline`, `ghost`, `soft`, `destructive`, `link`; states `default | hover | active | focus | disabled | loading`; sizes `xs (28px) | sm (36px) | md (40px) | lg (48px)`; `leadingIcon` / `trailingIcon`.
- **Icon Button**: `primary | secondary | outline | ghost | destructive`; shapes `rounded-square | circle`; wajib `aria-label`.
- **Link / Anchor**: `primary | neutral | muted`; underline `always | hover | never`; external arrow icon support.
- **Copy Button / Trigger**: states `idle | copied` (e.g., copy Booking Code `DB-2026-8412`).

## 2. Form Inputs & Controls
- **Text Input**: `default | hover | focus | error | success | disabled | read-only`; sizes `sm | md | lg`; `label`, `placeholder`, `helperText`, `prefix`, `suffix`, `leadingIcon`, `clearable`.
- **Password Input**: toggle show/hide + `focus | error | disabled`.
- **Search Input**: search icon + `empty | typing | filled | disabled` + shortcut hint (`⌘K`).
- **Number / Stepper Input**: horizontal or stacked `- / +` buttons + `min`, `max`, `unit` (e.g., Party Size, Pre-order Qty).
- **Textarea**: multi-line (`resize-y` / `resize-none`), validation states, `charCount` (Dietary Notes, Special Requests).
- **Select / Dropdown Trigger**: `placeholder | open | filled | error | disabled` in `sm | md | lg`.
- **OTP / Pin Input Cell**: single-char box (`empty | focused | filled | error`).
- **Checkbox**: `unchecked | checked | indeterminate` + label & description.
- **Radio Button**: `unselected | selected` + label & description.
- **Switch / Toggle**: `sm | md` binary on/off.
- **Slider / Range Track**: single or `min–max` range with start, end, and current labels.
- **Color Swatch / Picker Trigger**: `circle | rounded-square` with selected ring & hex label.

## 3. Selection Pills, Chips & Navigation Atoms
- **Filter Chip / Tag**: `active | inactive`, optional remove (`×`) and item `count`.
- **Tab Trigger**: `underline | pill | segmented` × `active | hover | disabled`, optional `icon` & `badgeCount` (Area Tabs: `All`, `Indoor`, `Outdoor`, `VIP`).
- **Pagination Item**: page numbers (`active | default`), `prev`, `next`, `ellipsis`.
- **Breadcrumb Item & Separator**: parent links, active page text, separator icon/char.
- **Time Slot Chip (DineBook)**: `default | selected (#FDE8D7 bg, #E0533C border, #8F2D1C text) | disabled` for 30-min intervals (`18:30`, `19:00`).

## 4. Status, Badges & Data Display Atoms
- **Status Badge**: `neutral | primary | success | warning | danger | info` × `solid | soft | outline` + status dot (`Available`, `Reserved`, `Occupied`, `Pending`, `Paid`, `Expired`, `Cancelled`).
- **Notification Counter / Dot**: red dot or compact count (`9+`, `99+`).
- **Avatar**: photo, initials, or fallback icon; `circle | rounded-square`; `xs`–`xl`; presence dot (`online | offline | busy`).
- **Key-Value / Stat Number**: label + primary metric + percentage trend indicator.
- **Currency / Price Atom**: IDR formatting (`Rp 50.000`), `normal | discount | strikethrough`.
- **Rating Star / Score**: `empty | half | full` star + score.
- **Kbd (Keyboard Shortcut Badge)**: `Ctrl + K`, `Esc`, `⌘K`.
- **Divider / Separator**: `horizontal | vertical` × `solid | dashed | dotted` + optional center label.
- **2D Table Node (DineBook)**: `Round | Square | Rectangle` × `Available | Selected (#FDE8D7 bg, #E0533C border, #8F2D1C text) | Reserved | Occupied` with concentric tabletop (`outerRadius = innerRadius + padding + border`), subtle `dropShadow`, status dot, `TableNumber`, and `Seats` (`4 seats`).

## 5. Feedback, Loading & Overlay Atoms
- **Spinner**: loading spinner in `sm | md | lg` and semantic colors.
- **Progress Bar**: determinate (`0–100%`) & indeterminate with semantic status colors.
- **Skeleton Placeholder**: text line, heading, circle avatar, thumbnail, button, and card blocks.
- **Tooltip**: `top | bottom | left | right` in `dark | light` themes.
- **Toast / Inline Alert Primitives**: semantic icon (`info | success | warning | danger`) + close button.

## 6. Media & Layout Primitives
- **Icon Wrapper**: uniform `lucide-react` sizing (`12px`–`32px`) & token colors (`currentColor`).
- **Image / Aspect Ratio Frame**: `1:1`, `4:3`, `16:9`, `21:9` with concentric radius & fallback.
- **Logo Mark / Wordmark**: `icon-only`, `horizontal`, `stacked` for light, dark, and monochrome backgrounds.

---

## FigCraft Execution Checklist
1. Create main components using `component.create` and combine states via `component.combineVariants`.
2. Bind dynamic text layers (`component.addProperty` + `component.bindProperty`) for `instance.create` + `instance.setProperties`.
3. Polish surfaces with `/better-ui` (concentric radii, layered shadows, optical alignment) and verify with `design.audit` + `screenshot`.
