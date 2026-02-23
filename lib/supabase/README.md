# `lib/supabase` — integracja z bazą danych

Katalog zawiera klientów i zapytania dla Supabase (frontend/server/admin).

## Zawartość

- `client.ts` / `server.ts` / `admin.ts` — konfiguracje klientów Supabase dla różnych kontekstów.
- `leads-service.ts` / `leads-service-admin.ts` — operacje na leadach.
- `services-queries.ts` — zapytania dotyczące usług.
- `admin-queries.ts` — zapytania panelu administracyjnego.
- `form-rate-limit-queries.ts` — wsparcie mechanizmów rate-limit dla formularzy.

## Dobre praktyki

- Rozdzielaj zapytania readonly od mutacji.
- Nigdy nie używaj klienta admin po stronie przeglądarki.
- Każdą operację DB opakowuj spójną obsługą błędów.
