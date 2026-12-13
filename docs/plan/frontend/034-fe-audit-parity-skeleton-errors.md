# 034 — [FE-7.1] Audit Parity Skeleton (`S1–S6`, `AS1–AS8`) & Error States (`E1–E7`, `AE1–AE5`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-7.1` |
| **Fase** | Fase 7 — Parity States, Aksesibilitas, Visual QA, Automated Testing & Verifikasi |
| **Owner Bot** | `Frontend` *(Verifikasi edge states bersama `Testing`; handoff hasil ke `Docs`)* |
| **Dependensi Task** | Seluruh Fase 5 & Fase 6 selesai ([`023`](./023-fe-midtrans-checkout-instructions.md)–[`033`](./033-fe-admin-menu-stock-vouchers-manager.md)) |
| **Dependensi Lintas Bot & Decision Gates** | `Testing` (titik verifikasi edge states), **`DG-2` [Locked by Owner]** (pastikan copy `E1` Hold Expired = **15 menit** dan `M18f` = **hold 15 menit, batal gratis ≥ 24 jam / `< 24 jam` fee 50%, reschedule H-24 max 1x**) |
| **Referensi** | `.figcraft` seluruh 14 Skeleton (`S1–S6`, `AS1–AS8`) & 12 Error States (`E1–E7`, `AE1–AE5`), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/034-fe-audit-parity-skeleton-errors.md` |

---

## Tujuan & Konteks Singkat

Melakukan audit menyeluruh 100% terhadap seluruh 14 layar skeleton (`S1–S6`, `AS1–AS8`) dan 12 error states (`E1–E7`, `AE1–AE5`) pada route `pendingComponent` dan `errorComponent` di Client maupun Admin Portal agar tidak terjadi layout shift besar (CLS), setiap CTA pemulihan bekerja nyata, serta copy `E1` konsisten dengan keputusan final **`DG-2` [Locked by Owner]**.

## Scope & Non-Scope

### In Scope
- Audit dan penyelarasan seluruh `pendingComponent` & `errorComponent` di `frontend/src/routes/` dan `frontend/src/features/`.
- Verifikasi 14/14 skeleton dan 12/12 error state + CTA pemulihannya (Retry, Kembali ke Floor Map, Reset Pencarian, Re-login Staff).
- Verifikasi copy `E1` (Hold Expired) sudah konsisten **15 menit** (`DG-2` Locked).
- Penambahan/pembaruan test simulasi error network (`E7`/`AE4`) & `401` (`AE5`).

### Out of Scope / Non-Scope
- Responsive Visual QA & WCAG 2.2 A11y audit (dikerjakan pada [`FE-7.2`](./035-fe-responsive-visual-theme-a11y-qa.md)).

## Target File

- **Modify**:
  - Route `pendingComponent` / `errorComponent` terkait di `frontend/src/routes/` dan `frontend/src/features/`
- **Create / Update**:
  - Test simulasi error network & `401` di `frontend/src/**/__tests__/`

## Kontrak Data, API & Desain

- **Endpoint API**: Simulasi error network (`NETWORK_ERROR`), `401 Unauthorized`, `404`, `5xx`, `expired`, `failed` pada `api-client.ts`.
- **Desain `.figcraft`**: 14 Skeleton (`S1–S6`, `AS1–AS8`) & 12 Error States (`E1–E7`, `AE1–AE5`).
- **Decision Gate `DG-2` [Locked by Owner]**: Copy `E1` (Hold Expired) wajib menampilkan durasi **15 menit** (dari `constants.ts`), bukan 10 menit.

## Spesifikasi Teknis Detail

1. Verifikasi setiap layar ber-data memiliki skeleton yang strukturnya cocok (tidak menyebabkan layout shift besar / CLS).
2. Verifikasi setiap error state (`E1`–`E7`, `AE1`–`AE5`) memiliki CTA pemulihan yang benar-benar berfungsi (Retry, Kembali ke Floor Map, Reset Pencarian, Re-login Staff), serta copy `E1` konsisten dengan keputusan final `DG-2` (15 menit hold).

## Acceptance Criteria

- [ ] 14/14 skeleton dan 12/12 error state terpasang dan teruji.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run test && npm run typecheck
```

- **Gate Lulus**: Audit checklist 14/14 skeleton & 12/12 error state lengkap serta test simulasi error network & `401` lulus.
