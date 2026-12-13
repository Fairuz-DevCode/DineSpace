# 035 — [FE-7.2] Responsive Visual QA (`390/768/1440px`), Theme Parity & WCAG 2.2 A11y Audit

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-7.2` |
| **Fase** | Fase 7 — Parity States, Aksesibilitas, Visual QA, Automated Testing & Verifikasi |
| **Owner Bot** | `Frontend` *(Catatan QA diteruskan ke `Testing` & `Docs`)* |
| **Dependensi Task** | [`034-fe-audit-parity-skeleton-errors.md`](./034-fe-audit-parity-skeleton-errors.md) (`FE-7.1`) |
| **Dependensi Lintas Bot & Decision Gates** | `Testing` (verifikasi visual & a11y lintas viewport) |
| **Referensi** | `.figcraft` Pages `05–07` (`390px`, `768px`, `1440px`), WCAG 2.2 AA, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/035-fe-responsive-visual-theme-a11y-qa.md` |

---

## Tujuan & Konteks Singkat

Memastikan seluruh layar kunci Client & Admin mencapai standar kualitas produksi pada matriks **3 viewport (`390px`, `768px`, `1440px`) × 2 tema (Light & Warm Espresso Dark)** serta lulus audit aksesibilitas **WCAG 2.2 AA** (keyboard-only booking flow, fokus terlihat, kontras teks ≥ 4.5:1, `aria-label`, dan `aria-live`).

## Scope & Non-Scope

### In Scope
- Inspeksi visual lintas viewport (`390px`, `768px`, `1440px`) dan lintas tema (Light & Warm Espresso Dark) untuk mencegah horizontal overflow, teks terpotong, atau overlap antara Floating Bottom Nav, Sticky Summary Bar, dan FAB.
- Audit aksesibilitas WCAG 2.2 AA (navigasi keyboard 100% pada flow utama, `focus-visible`, `aria-label`, `aria-live="polite"`, kontras warna ≥ 4.5:1).
- Penyesuaian minor styling/a11y di `frontend/src/` sesuai temuan QA.

### Out of Scope / Non-Scope
- Penambahan fitur bisnis baru di luar spesifikasi `.figcraft`.
- Eksekusi E2E Playwright (disiapkan & di-handoff ke `Testing` pada [`FE-7.4`](./037-fe-e2e-handoff-docs-report.md)).

## Target File

- **Modify**:
  - Penyesuaian minor styling/a11y di `frontend/src/` sesuai temuan QA

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada perubahan kontrak API.
- **Desain `.figcraft`**: Pages `05 - Mobile (390px)`, `06 - Tablet (768px)`, `07 - Laptop (1440px)` (Light & Warm Espresso Dark).
- **Standar Aksesibilitas**: WCAG 2.2 AA (kontras ≥ 4.5:1, keyboard navigation penuh, `aria-live="polite"`).

## Spesifikasi Teknis Detail

1. Cek visual seluruh layar kunci pada 3 viewport (`390px`, `768px`, `1440px`) × 2 tema (**Light** & **Warm Espresso Dark**): pastikan tidak ada horizontal overflow, teks terpotong, atau overlap antara Floating Bottom Nav / Sticky Summary Bar / FAB.
2. Cek aksesibilitas keyboard penuh: fokus terlihat, urutan Tab logis, `aria-label` pada seluruh icon button & node meja SVG, `aria-live="polite"` pada countdown/error banner/toast, kontras warna teks ≥ 4.5:1.

## Acceptance Criteria

- [ ] Nol horizontal scroll pada `390px`, `768px`, dan `1440px`.
- [ ] Flow booking utama (Menu → Cart → Floor Map → Checkout) dapat diselesaikan 100% dengan keyboard.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run verify
```

- **Gate Lulus**: Checklist manual/browser QA + a11y audit selesai tanpa temuan kritis dan `npm run verify` lulus.
