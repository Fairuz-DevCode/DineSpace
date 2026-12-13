# Phase 1 — Design System & Foundations (Reusable Blueprint)

Blueprint standar **Phase 1** yang bersifat *project-agnostic* untuk membangun fondasi Design System di FigCraft/Figma dan sinkron ke Tailwind CSS v4 (`@theme`). Cukup ganti `<Brand Accent>`, `<Font Family>`, dan `<Target File>` saat dipakai di project baru.

---

## 1. Project Configuration Inputs
- **Target File**: `.figcraft/<project>.figcraft`
- **Page**: `01 - Foundations`
- **Primary Brand Accent**: `<#HEX>` (misal DineBook: `#FAD7B4`)
- **Font Family**: `<Headings / Body / Mono>` (misal DineBook: `Satoshi`, `Satoshi`, `ui-monospace`)
- **UI Framework Target**: Tailwind CSS v4 (`@theme`) + `@base-ui/react`

---

## 2. Production 4-Collection Variable Architecture

### Collection 1: `Brand` (Raw Primitives — Tanpa Konteks UI)
- `typography/font-family/*`: `Headings`, `Body`, `Mono`
- `typography/font-weight/*`: `Regular (400)`, `Medium (500)`, `SemiBold (600)`, `Bold (700)`
- `color/*` (skala mentah `100–800` + `base/white`, `base/black`):
  - Brand palette (`<brand-hue>/100..800`)
  - Neutral ramp (`stone|slate|grey/100..800`)
  - Semantic hues (`green/100..800`, `amber/100..800`, `red/100..800`, `blue/100..800`)
- `scale/*` (**skala angka netral**):
  `0 (0)`, `25 (1)`, `50 (2)`, `100 (4)`, `150 (6)`, `200 (8)`, `300 (12)`, `400 (16)`, `500 (20)`, `600 (24)`, `700 (28)`, `800 (32)`, `900 (40)`, `1000 (48)`, `1100 (64)`, `full (999)`

### Collection 2: `Alias` (Semantic Meaning — *Aliased* ke `Brand`)
- **Colors**: `primary/*`, `neutral/*`, `success/*`, `warning/*`, `error/*`, `information/*` (termasuk `default`, `hover`, `foreground`)
- **Border Width**: `none → scale/0`, `thin → scale/25`, `thick → scale/50`, `heavy → scale/100`
- **Border Radius**: `sm → scale/150`, `md → scale/200`, `lg → scale/300`, `xl → scale/400`, `full → scale/full`
- **Spacing**: `xs → scale/100`, `sm → scale/200`, `md → scale/400`, `lg → scale/600`, `xl → scale/800`, `2xl → scale/1000`, `3xl → scale/1100` *(spasi komponen yang nilainya tetap di semua layar)*

### Collection 3: `Mapped` (`light` & `dark` Modes — *Aliased* ke `Alias`)
- **Text**: `headings`, `body`, `muted`, `action`, `action-hover`, `disabled`, `information`, `error`, `warning`, `success`, `on-action`
- **Icons**: `default`, `action`, `action-hover`, `disabled`, `information`, `error`, `warning`, `success`, `on-action`
- **Surface**: `page`, `default`, `muted`, `action`, `action-hover`, `action-subtle`, `success`, `warning`, `error`, `info`
- **Borders**: `default`, `focus`, `action`, `error`, `warning`, `success`

### Collection 4: `Responsive` (`Desktop`, `Tablet`, `Mobile` Modes)
- `Device Size`: `1440 / 768 / 390`
- `Grid/*`: `Columns` (`12 / 8 / 4`), `Margin` (`32 / 24 / 16`), `Gutter` (`24 / 16 / 12`)
- `Icon/*`: `sm` (`16 / 16 / 16`), `md` (`20 / 20 / 18`), `lg` (`24 / 22 / 20`)
- `H1–H6` & `Paragraph lg/md/sm/xsm`: `Font Size`, `Line Height`, `Paragraph Spacing`

> **Catatan**: `Motion` (`150/200/300ms`) dan `Z-Index` (`0–60`) didokumentasikan pada board & CSS `@theme` (tidak dimasukkan ke FigCraft Variables agar panel tetap bersih).

---

## 3. Canvas Layout Template (`01 - Foundations` · 8 Editorial Specimen Boards)
Setiap board adalah top-level frame terpisah (`width: 920px`, `padding: 32px`, `cornerRadius: 16px`, `stroke: #E6DFD6`, overline `11px Bold` + title `22px Bold`):
1. `01 - Color System` — 6 kolom gradasi vertikal `800 → 100` (`Primary`, `Error`, `Warning`, `Success`, `Base / Neutral`, `Info`).
2. `02 - Typography` — Tabel spesimen 2 kolom (`180px` metadata di kiri + *live sample* di kanan dengan *hairline divider* + badge `Aa`).
3. `03 - Spacing & Layout Grid` — Bar visual proporsional `4–64px` + diagram kolom wireframe **Mobile (4-col)**, **Tablet (8-col)**, **Desktop (12-col)**.
4. `04 - Elevation & Shadows` — Panggung `#FAF8F5` (`clip: false`, `padding: 32px`) dengan kartu mengambang `shadow-sm`, `shadow-md`, `shadow-lg`.
5. `05 - Border Radius & Stroke` — Kartu preview lengkungan (`6px–999px`) dengan ketebalan garis `1px`, `1.5px`, `2px`.
6. `06 - Iconography & Imagery` — Kotak skala ikon proporsional (`12–32px`) + frame rasio aspek (`16:9`, `4:3`, `1:1`).
7. `07 - Motion & Transitions` — Track bar visual durasi (`150ms`, `200ms`, `300ms`) + kurva `cubic-bezier`.
8. `08 - Z-Index Scale` — Susunan tumpukan vertikal dari `z-60 · toast` hingga `z-0 · base`.
