# 003 — [FE-0.3] Wiring TanStack Query Global (`QueryClientProvider` & Global Error Handling)

| Field | Nilai |
| :--- | :--- |
| **Task ID** | `FE-0.3` |
| **Fase** | Fase 0 — Fondasi, Dependencies, Design Tokens & Core Infrastructure |
| **Owner Bot** | `Frontend` *(Handoff hasil ke `Docs`)* |
| **Dependensi Task** | [`002-fe-design-tokens-theme-provider.md`](./002-fe-design-tokens-theme-provider.md) (`FE-0.2`) |
| **Dependensi Lintas Bot & Decision Gates** | Tidak ada blocker backend |
| **Referensi** | `.figcraft` Error States `E7` (Offline/API Error), `AE4` (Server Error), `AE5` (Session Expired), [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md) |
| **Pasangan Result** | `docs/result/frontend/003-fe-tanstack-query-global-errors.md` |

---

## Tujuan & Konteks Singkat

`@tanstack/react-query` sudah terpasang di `frontend/package.json` tetapi belum di-wire ke root aplikasi. Task ini menyiapkan instance `QueryClient` global dengan strategi retry cerdas dan penanganan error terpusat (`401 Session Expired` & offline/network error) serta membungkus aplikasi dengan `<QueryClientProvider>` dan `<ThemeProvider>`.

## Scope & Non-Scope

### In Scope
- Pembuatan `frontend/src/lib/query-client.ts` berisi konfigurasi `QueryClient`, `QueryCache`, dan `MutationCache` global.
- Integrasi `<QueryClientProvider client={queryClient}>` (dan `<ThemeProvider>`) di `frontend/src/main.tsx`.
- Penambahan unit test untuk retry logic dan deteksi error global `query-client.ts`.

### Out of Scope / Non-Scope
- Implementasi komponen UI `ErrorState` `E7`/`AE4`/`AE5` (dikerjakan pada [`FE-2.3`](./012-fe-shared-feedback-commerce-molecules.md) dan diaudit penuh di [`FE-7.1`](./034-fe-audit-parity-skeleton-errors.md)).
- Implementasi HTTP client envelope & mock router (dikerjakan pada [`FE-0.4`](./004-fe-api-client-formatters-hooks.md)).

## Target File

- **Create**:
  - `frontend/src/lib/query-client.ts`
  - `frontend/src/lib/__tests__/query-client.test.ts`
- **Modify**:
  - `frontend/src/main.tsx`

## Kontrak Data, API & Desain

- **Endpoint API**: Berlaku global untuk seluruh query/mutation `/api/v1/*`.
- **Skema DTO Terkait**: `ApiErrorSchema` pada [`references/frontend-dto-schemas.md`](../references/frontend-dto-schemas.md#a-commonschemats-locked).
- **Desain `.figcraft`**: Error States `E7` (Offline/API Error), `AE4` (Server Error), `AE5` (Session Expired).
- **Decision Gates**: Tidak ada.

## Spesifikasi Teknis Detail

1. Konfigurasi `QueryClient` default: `staleTime: 30_000`, `gcTime: 5 * 60_000`, `retry` pintar (jangan retry pada `400/401/403/404/422`; retry max 2x untuk error jaringan/`5xx`).
2. Tambahkan `QueryCache` & `MutationCache` global `onError`:
   - Jika menerima `401 Unauthorized` pada portal admin → clear admin session dan trigger redirect ke `/admin/login?reason=expired` (`AE5`).
   - Jika `!navigator.onLine` atau network failure → tandai error bertipe `NETWORK_ERROR` agar ditangkap `ErrorState` (`E7`/`AE4`).
3. Bungkus `<RouterProvider>` di `src/main.tsx` dengan `<QueryClientProvider client={queryClient}>` (dan `<ThemeProvider>`).

## Acceptance Criteria

- [ ] `useQuery` dan `useMutation` berfungsi di seluruh route.
- [ ] Error `401` dan offline ditangani secara deterministik tanpa crash uncaught.

## Verifikasi & Gate Lulus

```bash
cd frontend && npx vitest run src/lib/__tests__/query-client.test.ts && npm run typecheck
```

- **Gate Lulus**: Unit test `query-client.ts` retry logic & `npm run typecheck` lulus.
