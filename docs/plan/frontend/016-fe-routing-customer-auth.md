# 016 — [FE-3.2] Standalone Auth Routes Customer (`/auth/*`)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-3.2` |
| **Fase** | Fase 3 — Arsitektur Routing TanStack Router & Auth Guards |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`015-fe-routing-client-portal.md`](./015-fe-routing-client-portal.md) (`FE-3.1`) |
| **Dependensi Lintas Bot & Decision Gates** | **`DG-3` [Locked — Opsi A]** (Kontrak OTP 6-digit penuh — route `/auth/verify-otp` & `/auth/new-password` wajib hadir sejak awal) |
| **Referensi** | `.figcraft` `M7`, `M7b`, `M7c`, `M8`, `M9`, [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/016-fe-routing-customer-auth.md` |

---

## Tujuan & Konteks Singkat

Menyiapkan 5 route autentikasi customer standalone (`/auth/login`, `/auth/register`, `/auth/reset-password`, `/auth/verify-otp`, `/auth/new-password`) di luar `ClientShell` agar tampilan menggunakan layout centered card bersih (`tier="narrow"`) tanpa bottom nav maupun sidebar, serta mendukung redirect pasca-login yang type-safe.

## Scope & Non-Scope

### In Scope
- Pembuatan 5 file route di `frontend/src/routes/auth/`: `login.tsx`, `register.tsx`, `reset-password.tsx`, `verify-otp.tsx`, `new-password.tsx`.
- Validasi Zod untuk search params `redirect?` (di `/auth/login`) serta `identifier` & `purpose` (di `/auth/verify-otp`).

### Out of Scope / Non-Scope
- Implementasi formulir dan mutasi API autentikasi customer (dikerjakan pada [`FE-5.3`](./025-fe-customer-auth-flows.md)).
- Staff login `/admin/login` (dikerjakan pada [`FE-3.3`](./017-fe-routing-admin-portal-guards.md)).

## Target File

- **Create**:
  - `frontend/src/routes/auth/login.tsx`
  - `frontend/src/routes/auth/register.tsx`
  - `frontend/src/routes/auth/reset-password.tsx`
  - `frontend/src/routes/auth/verify-otp.tsx`
  - `frontend/src/routes/auth/new-password.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Tidak ada (lapisan routing; integrasi endpoint di [`FE-5.3`](./025-fe-customer-auth-flows.md)).
- **Desain `.figcraft`**: `M7` (Login), `M7b` (Sign Up), `M7c` (Reset Password), `M8` (Verify OTP), `M9` (Create New Password) — centered narrow card tanpa `ClientShell`.
- **Decision Gates**: **`DG-3` [Locked — Opsi A]** (kontrak OTP 6-digit penuh via `OtpDeliveryChannelInterface`, Email v1 Mailpit/SMTP, WhatsApp via `.env`).

## Spesifikasi Teknis Detail

1. Tanpa `ClientShell` bottom nav/sidebar; menggunakan layout centered card (`tier="narrow"`).
2. `/auth/login` menerima search param `redirect?` untuk kembali otomatis ke halaman asal (mis. `/book/floor-map` atau `/profile`) setelah login sukses.
3. `/auth/verify-otp` menerima `identifier` & `purpose` lewat search params tervalidasi Zod.

## Acceptance Criteria

- [ ] Navigasi antar 5 route Auth lancar tanpa layout flicker.

## Verifikasi & Gate Lulus

```bash
cd frontend && npm run typecheck
```

- **Gate Lulus**: `routeTree.gen.ts` menyertakan kelima route `/auth/*` tanpa error TypeScript.
