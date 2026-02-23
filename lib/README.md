# `lib` — dokumentacja techniczna modułów

Ten katalog zawiera warstwy logiki współdzielonej, niezależnej od pojedynczych komponentów UI.

## Spis modułów

- [`analytics/`](./analytics/README.md) — pipeline trackowania i zapisu eventów.
- [`api/`](./api/README.md) — klient HTTP i helpery route handlerów.
- [`config/`](./config/README.md) — konfiguracje globalne (np. breakpoints).
- [`domain/`](./domain/README.md) — typy i kontrakty domenowe.
- [`error/`](./error/README.md) — jednolita obsługa błędów.
- [`forms/`](./forms/README.md) — logika schematów formularza.
- [`helpers/`](./helpers/README.md) — drobne helpery współdzielone.
- [`services/`](./services/README.md) — model usług i reguły biznesowe.
- [`supabase/`](./supabase/README.md) — klient i zapytania do Supabase.
- [`utils/`](./utils/README.md) — ogólne utility functions.
- [`whatsapp/`](./whatsapp/README.md) — budowanie wiadomości i linków WhatsApp.

## Pliki root

- `metadata.ts` — site config i domyślne metadane SEO.
- `utils.ts` — podstawowe helpery globalne (`cn`).
