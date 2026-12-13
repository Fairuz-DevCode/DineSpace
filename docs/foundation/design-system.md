# DineBook — Design System & Foundation Standards

Standar desain resmi **DineBook** sebagai acuan tunggal untuk FigCraft (`.figcraft/dinebook.figcraft`) dan implementasi Tailwind CSS v4 (`@theme`) + `@base-ui/react` di `frontend/`.

---

## 1. Color System (Sistem Warna)

### 1.1 Brand / Accent Colors
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--color-accent` | `#E0533C` | Primary CTA, active radio/checkbox/switch, selected states |
| `--color-accent-gradient` | `linear-gradient(135deg, #E0533C 0%, #F2A33A 100%)` | Hero CTA and primary highlights |
| `--color-accent-hover` | `#C8422C` | Hover / active state for primary CTA |
| `--color-accent-fg` | `#FFFFFF` | High-contrast white text & icon on `#E0533C` |
| `--color-accent-soft` | `#FDE8D7` (alt `#FAD7B4`) | Soft badge background, selected time slot chip, active tab pill (with `#8F2D1C` or `#1C1917` text) |
| `--color-accent-subtle` | `#FBF3EB` | Subtle tinted surface highlight |

### 1.2 Neutral / Surface Colors
| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#FAF8F5` | `#12100E` | Page background |
| `--color-surface` | `#FFFFFF` | `#1C1917` | Cards, modals, drawers |
| `--color-surface-muted` | `#F3EFEA` | `#292524` | Secondary containers, disabled fields |
| `--color-text` | `#1C1917` | `#FAF8F5` | Primary headings & body |
| `--color-text-muted` | `#6B625B` | `#A8A29E` | Captions, placeholders, helper text |
| `--color-border` | `#E6DFD6` | `#3F3A36` | Dividers, card & input borders |

### 1.3 Semantic / Status Colors
| Token | Hex | Subtle BG | Usage |
| :--- | :--- | :--- | :--- |
| `--color-success` | `#16A34A` | `#DCFCE7` | Table `Available`, payment `Paid`, confirmed |
| `--color-warning` | `#D97706` | `#FEF3C7` | Table `Reserved`, `Pending` payment, 15m hold |
| `--color-danger` | `#DC2626` | `#FEE2E2` | Table `Occupied`, `Cancelled`, `Expired`, errors |
| `--color-info` | `#2563EB` | `#DBEAFE` | Informational banners, H-24h policy notices |

---

## 2. Typography (Tipografi)
- **Font Family**: `--font-display: "Satoshi", sans-serif;`, `--font-sans: "Satoshi", sans-serif;`
- **Mono (Booking Code)**: `ui-monospace, SFMono-Regular, Menlo, monospace`

| Level | Size / Line-Height | Weight | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `32px / 38px` | `700` (Bold) | `-0.02em` | Desktop Hero |
| **H1** | `24px / 30px` | `700` (Bold) | `-0.015em` | Page Title |
| **H2** | `20px / 26px` | `600` (SemiBold) | `-0.01em` | Section Heading |
| **H3** | `18px / 24px` | `600` (SemiBold) | `-0.005em` | Subsection / Drawer Title |
| **H4** | `16px / 22px` | `600` (SemiBold) | `0em` | Card Title |
| **H5** | `14px / 20px` | `600` (SemiBold) | `0em` | Form Label / Table Header |
| **H6** | `12px / 16px` | `600` (SemiBold) | `0.02em` | Overline / Section Tag |
| **Body** | `14px / 20px` | `400` / `500` | `0em` | Default UI & Paragraph |
| **Caption** | `12px / 16px` | `500` (Medium) | `0.01em` | Helper text, timestamps |

---

## 3. Spacing & Layout Grid
- **Spacing Scale** (`4px` base): `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`.
- **Responsive Breakpoints** (Mobile-First):
  - Default (Mobile): `< 640px` (design base `390px`, **4 columns**, `16px` margin, `12px` gutter)
  - `sm`: `640px`
  - `md` (Tablet): `768px` (**8 columns**, `24px` margin, `16px` gutter)
  - `lg`: `1024px`
  - `xl` (Desktop): `1280px` / `1440px` (**12 columns**, max container `1280px`, `32px` margin, `24px` gutter)

---

## 4. Elevation & Shadows
| Token | CSS Value | Usage |
| :--- | :--- | :--- |
| `shadow-sm` | `0 1px 2px rgba(28, 25, 23, 0.06)` | Cards, inputs, time slot chips |
| `shadow-md` | `0 4px 12px rgba(28, 25, 23, 0.08)` | Sticky navbar, dropdowns, popovers |
| `shadow-lg` | `0 12px 32px rgba(28, 25, 23, 0.14)` | Modals, Midtrans Snap sheet, drawers |
| `backdrop-blur` | `backdrop-blur-md` (`12px`) | Sticky header & modal overlay |

---

## 5. Border Radius & Stroke
- **Radii (`--radius-*`)**: `rounded-sm` (`6px`), `rounded-md` (`8px`), `rounded-lg` (`12px`), `rounded-xl` (`16px`), `rounded-full` (`9999px` pill/circle).
- **Stroke / Border Weight**:
  - `1px`: Default card borders, dividers, inactive inputs.
  - `1.5px`: Selected time slots, 2D table nodes.
  - `2px`: Focus rings (`#E0533C`) & selected 2D table highlight.

---

## 6. Iconography & Imagery
- **Icon Library**: `lucide-react` (sudah terpasang di `frontend/package.json`).
- **Icon Stroke**: `1.5px` (default UI) / `2px` (small emphasis).
- **Icon Sizes**: `16px` (inline/badge), `20px` (buttons/inputs), `24px` (navbar/section).
- **Image Aspect Ratios**:
  - `16:9` — Restaurant area ambiance & hero banners (Indoor, Outdoor, VIP).
  - `4:3` — Floor plan preview / location cards.
  - `1:1` — Menu pre-order item thumbnails.

---

## 7. Motion & Transitions
| Token | Duration | Easing | Usage |
| :--- | :--- | :--- | :--- |
| `--ease-snappy` | `150ms` | `cubic-bezier(0.2, 0, 0, 1)` | Button hover, chip select, table hover |
| `--ease-default` | `200ms` | `cubic-bezier(0.3, 0, 0, 1)` | Tabs, dropdowns, accordion |
| `--ease-modal` | `300ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Modal/drawer enter & exit |

---

## 8. Z-Index Scale
| Layer | Z-Index | Usage |
| :--- | :--- | :--- |
| `base` | `0` | Page content & floor map canvas |
| `dropdown` | `20` | Select popups, table status popovers |
| `sticky` | `30` | Sticky navbar, mobile bottom booking bar |
| `overlay` | `40` | Modal/drawer backdrop |
| `modal` | `50` | Dialogs, Midtrans Snap sheet, drawers |
| `toast` | `60` | Real-time notifications & alerts |
