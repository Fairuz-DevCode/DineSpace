# 017 — [TEST-017] QA Frontend Parity, Responsive/Theme/A11y, Verify Gate & E2E Handoff (`FE-034`–`FE-037`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `TEST-017` (`017-qa-fe-034-037-parity-a11y-verify-handoff`) |
| **Domain** | `Testing` (QA Frontend) |
| **Status** | **Pending** |
| **Owner Bot** | `Testing` |
| **Referensi Plan FE** | [`034-fe-audit-parity-skeleton-errors.md`](../frontend/034-fe-audit-parity-skeleton-errors.md), [`035-fe-responsive-visual-theme-a11y-qa.md`](../frontend/035-fe-responsive-visual-theme-a11y-qa.md), [`036-fe-unit-component-tests-verify-gate.md`](../frontend/036-fe-unit-component-tests-verify-gate.md), [`037-fe-e2e-handoff-docs-report.md`](../frontend/037-fe-e2e-handoff-docs-report.md) |
| **Standar Acuan** | [`../README.md`](../README.md) (Fase 7 Quality Gates, WCAG 2.2 AA, `.figcraft` Parity) |
| **Target Result** | `docs/result/testing/017-qa-fe-034-037-parity-a11y-verify-handoff.md` |

---

## Tujuan & Referensi

Memverifikasi fase finalisasi Frontend pada [`FE-034`](../frontend/034-fe-audit-parity-skeleton-errors.md) s.d. [`FE-037`](../frontend/037-fe-e2e-handoff-docs-report.md): audit paritas 14/14 skeleton (`S1–S6`, `AS1–AS8`) & 12/12 error states (`E1–E7`, `AE1–AE5`), QA visual responsif pada 3 viewport (`390px`, `768px`, `1440px`) × 2 tema (**Light** & **Warm Espresso Dark**), audit aksesibilitas WCAG 2.2 AA, kelulusan penuh unit/component test suite (`npm run verify`), serta kesiapan artefak handoff E2E (`E2E-1`–`E2E-5`).

## Prasyarat / Environment

- Seluruh task Frontend `FE-001`–`FE-037` selesai.
- Browser headless / Playwright atau DevTools viewport tersedia untuk verifikasi visual & A11y.

## Skenario Uji

### 1. Happy Path
- **Skeleton & Error Parity (`FE-034`)**: Seluruh 14 skeleton (`S1–S6`, `AS1–AS8`) dan 12 error states (`E1–E7`, `AE1–AE5`) terpasang, terpicu pada kondisi yang tepat, dan konsisten dengan copy `DG-2`.
- **Responsive & Theme QA (`FE-035`)**: Tidak ada horizontal overflow, clipping, atau broken layout pada `390px` (Mobile), `768px` (Tablet), dan `1440px` (Laptop) di tema Light maupun Warm Espresso Dark.
- **Unit & Component Tests (`FE-036`)**: Seluruh unit & component test Vitest berjalan stabil dan lulus 100% dalam `npm run verify`.
- **E2E Handoff (`FE-037`)**: Selector/test-id dan skenario `E2E-1` s.d. `E2E-5` terdokumentasi jelas dan siap dipakai pada `TEST-018` dan `TEST-019`.

### 2. Edge & Error Path
- Pengujian `prefers-reduced-motion: reduce` memastikan transisi/animasi berkurang atau non-aktif tanpa merusak fungsi UI.
- Zoom browser 200% tidak memutus tombol aksi utama atau form checkout.

### 3. WCAG 2.2 AA & Security Hygiene
- Kontras warna teks & kontrol interaktif memenuhi rasio minimum WCAG 2.2 AA di kedua tema.
- Navigasi keyboard penuh (skip link / logical tab order / visible focus ring) bekerja di Client & Admin Portal.
- Production build (`npm run build`) bebas dari secret/credential hardcoded maupun console error kritis.

## Perintah Verifikasi

```bash
cd frontend
npm run verify
```

## Acceptance Criteria

- [ ] 14/14 skeleton (`S1–S6`, `AS1–AS8`) dan 12/12 error states (`E1–E7`, `AE1–AE5`) terverifikasi fungsional.
- [ ] Visual QA pada 3 breakpoint (`390/768/1440px`) × 2 tema (Light & Warm Espresso Dark) dan WCAG 2.2 AA lulus tanpa temuan blocker/major.
- [ ] Gate `cd frontend && npm run verify` (ESLint, TypeScript, Prettier, Vitest, Vite build) lulus 100%.
- [ ] Paket handoff E2E (`FE-037`) siap untuk eksekusi `TEST-018` dan `TEST-019`.
