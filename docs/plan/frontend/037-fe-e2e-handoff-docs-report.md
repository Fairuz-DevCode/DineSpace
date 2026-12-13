# 037 — [FE-7.4] Penyiapan Skenario E2E (Handoff ke `Testing`) & Laporan Eksekusi (Handoff ke `Docs`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-7.4` |
| **Fase** | Fase 7 — Parity States, Aksesibilitas, Visual QA, Automated Testing & Verifikasi |
| **Owner Bot** | `Frontend` *(Handoff E2E ke `Testing`; handoff laporan final ke `Docs`)* |
| **Dependensi Task** | [`036-fe-unit-component-tests-verify-gate.md`](./036-fe-unit-component-tests-verify-gate.md) (`FE-7.3`) |
| **Dependensi Lintas Bot & Decision Gates** | **`Testing`** (eksekusi E2E Playwright `E2E-1` s.d. `E2E-5`), **`Docs`** (pencatatan laporan ke `docs/result/frontend/NNN-fe-*.md`) |
| **Referensi** | [`docs/PRD.md` (Quality, Verification & E2E Testing)](../../PRD.md#54-quality-verification-and-e2e-testing-gates), `SOUL.md`, [`../../result/README.md`](../../result/README.md), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/037-fe-e2e-handoff-docs-report.md` |

---

## Tujuan & Konteks Singkat

Menutup rangkaian implementasi Frontend Fase 0–7 dengan menyusun paket handoff skenario E2E prioritas (`E2E-1` s.d. `E2E-5`) kepada bot **`Testing`** serta mengirimkan laporan eksekusi final terstruktur per fase (ringkasan perubahan, daftar file, branch/commit worktree, output `npm run verify`, catatan visual) kepada bot **`Docs`** untuk dicatat 1-to-1 ke `docs/result/frontend/`.

## Scope & Non-Scope

### In Scope
- Penyusunan 5 skenario E2E prioritas (`E2E-1` s.d. `E2E-5`) berikut test data/fixture dan langkah verifikasi untuk bot `Testing`.
- Pengiriman laporan eksekusi final per fase kepada bot `Docs` melalui `orca orchestration send`.

### Out of Scope / Non-Scope
- Menulis langsung ke folder `docs/result/` dari bot `Frontend` (wewenang bot `Docs`).
- Mengubah branch `main` secara langsung (eksekusi kode tetap di worktree/branch terpisah).

## Target File

- *(Tidak menulis langsung ke `docs/result/`)* — kirim laporan terstruktur via `orca orchestration send` ke `Testing` & `Docs`.

## Kontrak Data, API & Desain

- **5 Skenario E2E Prioritas (`Testing`)**:
  - `E2E-1`: Guest Pre-order Menu + Voucher + 2D Floor Map + Midtrans VA/QRIS → E-Ticket QR.
  - `E2E-2`: Table Deposit flow (tanpa menu) + Hold Expiry (`E1`, 15 menit sesuai `DG-2` Locked).
  - `E2E-3`: Guest Lookup (`DB-code + contact` → `guest_access_token`) → Reschedule (verify limit `1/1`) & Cancel/Refund preview (dengan verifikasi `contact`/`guest_access_token`).
  - `E2E-4`: Admin Login (`A0`) → Isolasi guard → Dashboard (`A1`) → QR Check-in manual (`A12`) → Status Seated → Completed (`A3–A4`).
  - `E2E-5`: Admin Walk-in Wizard (`A5–A11`) + Menu Stock Toggle (`A13`) + Voucher Toggle (`A17`).
- **Format Laporan ke `Docs`**: Referensi plan `docs/plan/frontend/NNN-fe-<slug>.md`, ringkasan perubahan, daftar file, branch/commit, hasil `npm run verify`, dan catatan visual/a11y.

## Spesifikasi Teknis Detail

1. Susun daftar skenario E2E prioritas untuk diserahkan ke bot `Testing`:
   - E2E-1: Guest Pre-order Menu + Voucher + 2D Floor Map + Midtrans VA/QRIS → E-Ticket QR.
   - E2E-2: Table Deposit flow (tanpa menu) + Hold Expiry (`E1`).
   - E2E-3: Guest Lookup (`DB-code + contact` → `guest_access_token`) → Reschedule (verify limit `1/1`) & Cancel/Refund preview.
   - E2E-4: Admin Login (`A0`) → Isolasi guard → Dashboard (`A1`) → QR Check-in manual (`A12`) → Status Seated → Completed (`A3–A4`).
   - E2E-5: Admin Walk-in Wizard (`A5–A11`) + Menu Stock Toggle (`A13`) + Voucher Toggle (`A17`).
2. Kirim laporan final per fase ke bot `Docs` (referensi plan, ringkasan perubahan, daftar file, branch/commit, hasil `npm run verify`, catatan visual).

## Acceptance Criteria

- [ ] Handoff terkirim ke `Testing` dan `Docs` sesuai protokol `SOUL.md`.

## Verifikasi & Gate Lulus

- Konfirmasi pengiriman pesan handoff ke `Testing` dan `Docs`.
- **Gate Lulus Fase 7**: `npm run verify` 100% hijau (0 lint error, 0 type error, 0 format diff, seluruh test lulus, build produksi bersih), seluruh screen & state teraudit, dan handoff selesai.
