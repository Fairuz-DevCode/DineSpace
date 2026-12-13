# Phase 1 Result — Foundations (`01 - Foundations`)

> **Design Source**: [dinebook.figcraft](../../../.figcraft/dinebook.figcraft) · Page `01 - Foundations` (Page ID `1`)
> **Verified Audit**: **10 top-level boards** (8 Light Mode on left `x=80..1980`, 2 Warm Espresso Dark Mode on right `x=2200`) · **0 overlaps** · **219 FigCraft Variables** (4 collections) · **100% synced with Pages 5–7**

---

## 1. Complete Canvas Inventory (`01 - Foundations`)

| Node ID | Board Name | Theme | Pos (`x, y`) | Size (`w × h`) | Verified Details |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `445` | `01 - Color System` | Light | `80, 80` | `920 × 787` | 2 rows × 3 ramps: Primary Warm Amber (`#C87A2B` ★ Light / `#E09142` ★ Dark), Error (`#DC2626`), Warning (`#D97706`), Success (`#16A34A`), Base/Neutral (`#1C1917`–`#FAF8F5`), Info (`#2563EB`) |
| `605` | `02 - Typography` | Light | `80, 920` | `920 × 550` | `Satoshi` specimen table (Display → Caption) + `ui-monospace` booking code spec |
| `655` | `03 - Spacing & Layout Grid` | Light | `80, 1580` | `920 × 535` | 7 spacing bars (`4px`–`64px`) + Mobile 390 / Tablet 768 / Laptop 1440 column previews in `#C87A2B` |
| `718` | `04 - Elevation & Shadows` | Light | `80, 2160` | `920 × 294` | `shadow-sm`, `shadow-md`, `shadow-lg + blur` depth cards |
| `735` | `05 - Border Radius & Stroke` | Light | `1060, 80` | `920 × 240` | 5 radius previews (`6px`, `8px`, `12px`, `16px`, `999px`) in `#C87A2B` |
| `760` | `06 - Iconography & Imagery` | Light | `1060, 370` | `920 × 283` | `lucide-react` stroke (`1.5px` / `2px`), size scale (`16/20/24/56px`), ratios (`1:1`, `4:3`, `16:9`) |
| `795` | `07 - Motion & Transitions` | Light | `1060, 680` | `920 × 218` | `150ms` snappy, `200ms` default, `300ms` modal/drawer easing curves |
| `815` | `08 - Z-Index Scale` | Light | `1060, 960` | `920 × 448` | 6 layer tiers (`0` floor map canvas to `60` floating alerts) |
| `47804` | `09 - Warm Espresso Dark Mode` | **Dark** | `2200, 80` | `920 × 360` | 10-swatch Warm Espresso Dark token grid (`#12100E` canvas, transparent wrappers verified via screenshot) |
| `48023` | `09b - Dark Mode Surfaces & Elevation` | **Dark** | `2200, 480` | `920 × 240` | 3-tier Dark surface contrast cards (`Level 0 #12100E`, `Level 1 #231F1D`, `Level 2 #2A2523`) |

---

## 2. Production Color System (Extracted & Verified Across All 786 Screens)

### 2.1 Primary Warm Amber Scale (`448`)
| Scale | Hex | Label on Board | Usage Across Pages 5–7 |
| :--- | :--- | :--- | :--- |
| `800` | `#2C1E16` | `800 — #2C1E16 (Espresso)` | Admin Total Revenue Hero Card (`A1`), warm dark hero accent |
| `700` | `#3B2618` | `700 — #3B2618 (Dark Tint)` | Selected voucher card (`M4b`, `M18c`) & promo tint in Dark Mode |
| `600` | `#A6621E` | `600 — #A6621E (Hover)` | Primary CTA hover & pressed state in Light Mode |
| `500` | `#C87A2B` | `500 — #C87A2B ★ Light` | **Primary Brand Light** — CTAs, active tabs, FAB (`48×48`), selected radio/table, prices |
| `400` | `#E09142` | `400 — #E09142 ★ Dark` | **Primary Brand Dark** — CTAs, active sidebar pill, FAB, selected calendar day, QR reticle |
| `300` | `#F5E6D3` | `300 — #F5E6D3 (Soft Fill)` | Avatar circles (`RP`), inactive discount badge fill, soft icon circles |
| `200` | `#FDE3B8` | `200 — #FDE3B8 (Badge Tint)` | Active badge tint, voucher overlines, highlight pills |
| `100` | `#FEF3E8` | `100 — #FEF3E8 (Subtle)` | Light subtle tinted card backgrounds |

### 2.2 Complete Light vs Warm Espresso Dark Semantic Token Mapping
| Semantic Role | CSS Custom Property | Light Mode | Warm Espresso Dark Mode | Observed Node Count (Pages 5–7) |
| :--- | :--- | :--- | :--- | :--- |
| **Page Canvas** | `--color-bg` | `#FAF8F5` | `#12100E` | 2,933 Light / 348 Dark |
| **Primary Card Surface** | `--color-surface` | `#FFFFFF` | `#231F1D` | 4,589 Light / 441 Dark |
| **Navigation Shell (Nav/Sidebar)** | `--color-surface-nav` | `#FFFFFF` | `#262220` | 481 Dark nav/bar nodes |
| **Input / Chip / Skeleton Fill** | `--color-surface-input` | `#F5F5F7` / `#FAF8F5` | `#2A2523` | 599 Dark / 265 Light inputs |
| **Muted Surface / Skeleton Light** | `--color-surface-muted` | `#F2ECE4` / `#EAE3D9` | `#2A2523` | 462 Light shimmer/muted |
| **Primary Border / Divider** | `--color-border` | `#EDE4D8` / `#E6DFD6` | `#332E2B` | 2,074 Dark / 1,279 Light strokes |
| **Elevated / Active Border** | `--color-border-strong` | `#DDD5CC` | `#4A3F38` | 1,003 Light / 436 Dark |
| **Primary Text / Headings** | `--color-text` | `#1C1917` | `#FAF8F5` | 4,247 Light / 2,933+ Dark |
| **Secondary Text / Body** | `--color-text-secondary` | `#6B625B` | `#A8A29E` | 1,858 Dark / 555 Light |
| **Muted Text / Placeholders** | `--color-text-muted` | `#8A7B70` / `#A8A29E` | `#8A7B70` | 218+ meta labels |
| **Brand Accent (CTA / Active)** | `--color-accent` | `#C87A2B` | `#E09142` | 1,568 Light / 567 Dark |
| **Brand Accent Foreground** | `--color-accent-fg` | `#FFFFFF` | `#12100E` | High-contrast CTA text |
| **Warm Hero / Espresso Card** | `--color-espresso` | `#2C1E16` | `#2C1E16` | 496 nodes (`A1` Revenue Hero) |
| **Warm Selected Tint** | `--color-accent-tint` | `#FEF3E8` | `#3B2618` | 265 Dark selected rows |
| **Countdown / Hold Banner Tint** | `--color-warning-tint` | `#FEF3C7` | `#2F2114` | 356 Dark timer/hold banners |

### 2.3 Full Semantic Status Palette (100–800)
| Scale | Neutral (`stone`) | Success (`green`) | Warning (`amber`) | Error (`red`) | Info (`blue`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **800** | `#1C1917` | `#09411E` | `#573002` | `#580F0F` | `#0F285E` |
| **700** | `#292524` | `#0D622C` | `#824704` | `#841717` | `#163B8D` |
| **600** | `#44403C` | `#12823B` | `#AE5F05` | `#B01E1E` | `#1E4FBC` |
| **500** | `#6B625B` | `#16A34A` ★ | `#D97706` ★ | `#DC2626` ★ | `#2563EB` ★ |
| **400** | `#A8A29E` | `#45B56E` | `#E19238` | `#E35151` | `#5182EF` |
| **300** | `#D6CFC7` | `#73C892` | `#E8AD6A` | `#EA7D7D` | `#7CA1F3` |
| **200** | `#E6DFD6` | `#A2DAB7` | `#F0C99B` | `#F1A8A8` | `#A8C1F7` |
| **100** | `#FAF8F5` | `#D0EDDB` | `#F7E4CD` | `#F8D4D4` | `#D3E0FB` |

---

## 3. Complete FigCraft Variable Architecture (219 Variables · 4 Collections)

| Collection | Count | Modes | Variable Groups |
| :--- | :--- | :--- | :--- |
| **1. `Brand`** | `73` | `Value` | `typography/font-family/{Headings,Body,Mono}` (`Satoshi`, `ui-monospace`); `typography/font-weight/{Regular:400,Medium:500,SemiBold:600,Bold:700}`; `color/{peach,red,amber,green,stone,blue}/{100..800}` + `color/base/{white,black}`; `scale/{0,25:1,50:2,100:4,150:6,200:8,300:12,400:16,500:20,600:24,700:28,800:32,900:40,1000:48,1100:64,full:999}` |
| **2. `Alias`** | `73` | `Brand 1` | `primary/{100..800,default,hover,foreground}`; `neutral/{100..800,white,black}`; `success/{100..800,default}`; `error/{100..800,default}`; `warning/{100..800,default}`; `information/{100..800,default}`; `border-width/{none,thin,thick,heavy}`; `border-radius/{sm,md,lg,xl,full}`; `spacing/{xs,sm,md,lg,xl,2xl,3xl}` |
| **3. `Mapped`** | `36` | `light`, `dark` | `Text/{headings,body,muted,action,action-hover,disabled,information,error,warning,success,on-action}`; `Icons/{default,action,action-hover,disabled,information,error,warning,success,on-action}`; `Surface/{page,default,muted,action,action-hover,action-subtle,success,warning,error,info}`; `Borders/{default,focus,action,error,warning,success}` |
| **4. `Responsive`** | `37` | `Desktop` (1440), `Tablet` (768), `Mobile` (390) | `Device Size`; `H1–H6/{Font Size, Line Height, Paragraph Spacing}`; `Paragraph {lg,md,sm,xsm}/{Font Size, Line Height, Paragraph Spacing}`; `Grid/{Columns, Margin, Gutter}`; `Icon/{sm,md,lg}` |

### 3.1 Responsive Variable Matrix (Exact Values in `dinebook.figcraft`)
| Token | Desktop (`1440px`) | Tablet (`768px`) | Mobile (`390px`) |
| :--- | :--- | :--- | :--- |
| `H1` (Size / LH / Gap) | `32px / 38px / 24px` | `28px / 34px / 20px` | `24px / 30px / 16px` |
| `H2` (Size / LH / Gap) | `24px / 30px / 20px` | `22px / 28px / 16px` | `20px / 26px / 14px` |
| `H3` (Size / LH / Gap) | `20px / 26px / 16px` | `19px / 25px / 14px` | `18px / 24px / 12px` |
| `H4` (Size / LH / Gap) | `18px / 24px / 12px` | `17px / 23px / 12px` | `16px / 22px / 10px` |
| `H5` (Size / LH / Gap) | `16px / 22px / 10px` | `15px / 21px / 10px` | `14px / 20px / 8px` |
| `H6` (Size / LH / Gap) | `14px / 20px / 8px` | `13px / 18px / 8px` | `12px / 16px / 6px` |
| `Paragraph lg` | `16px / 24px / 16px` | `16px / 24px / 14px` | `15px / 22px / 12px` |
| `Paragraph md` | `14px / 20px / 12px` | `14px / 20px / 12px` | `14px / 20px / 10px` |
| `Paragraph sm` | `13px / 18px / 10px` | `13px / 18px / 10px` | `12px / 16px / 8px` |
| `Paragraph xsm` | `12px / 16px / 8px` | `12px / 16px / 8px` | `11px / 14px / 6px` |
| `Icon sm / md / lg` | `16 / 20 / 24px` | `16 / 20 / 22px` | `16 / 18 / 20px` |
| **Actual Screen Layout Margin** | `64px` Full (`1072px`) · `160px` Focal (`880px`) | `40px` (`688px`) · `32px` top | `16px` (`358px`) · `16px` top |

---

## 4. Production CSS / Tailwind v4 `@theme` Implementation Reference

```css
/* frontend/src/index.css — Synced 1:1 with dinebook.figcraft (01 - Foundations) */
@theme {
  --font-display: "Satoshi", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Satoshi", ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 3px rgba(28, 25, 23, 0.08);
  --shadow-md: 0 4px 12px rgba(28, 25, 23, 0.12);
  --shadow-lg: 0 12px 28px rgba(28, 25, 23, 0.18);

  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
  --ease-default: cubic-bezier(0.3, 0, 0, 1);
  --ease-overlay: cubic-bezier(0.22, 1, 0.36, 1);
}

:root {
  --color-bg: #FAF8F5;
  --color-surface: #FFFFFF;
  --color-surface-nav: #FFFFFF;
  --color-surface-input: #F5F5F7;
  --color-surface-muted: #EAE3D9;
  --color-border: #EDE4D8;
  --color-border-strong: #DDD5CC;
  --color-text: #1C1917;
  --color-text-secondary: #6B625B;
  --color-text-muted: #8A7B70;
  --color-accent: #C87A2B;
  --color-accent-hover: #A6621E;
  --color-accent-fg: #FFFFFF;
  --color-accent-tint: #FEF3E8;
  --color-espresso: #2C1E16;
  --color-success: #16A34A;
  --color-warning: #D97706;
  --color-danger: #DC2626;
  --color-info: #2563EB;
}

.dark {
  --color-bg: #12100E;
  --color-surface: #231F1D;
  --color-surface-nav: #262220;
  --color-surface-input: #2A2523;
  --color-surface-muted: #2A2523;
  --color-border: #332E2B;
  --color-border-strong: #4A3F38;
  --color-text: #FAF8F5;
  --color-text-secondary: #A8A29E;
  --color-text-muted: #8A7B70;
  --color-accent: #E09142;
  --color-accent-hover: #C87A2B;
  --color-accent-fg: #12100E;
  --color-accent-tint: #3B2618;
  --color-espresso: #2C1E16;
  --color-warning-tint: #2F2114;
  --color-success: #22C55E;
  --color-warning: #E09142;
  --color-danger: #DC2626;
  --color-info: #5182EF;
}
```
