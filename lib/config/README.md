# `lib/config` — konfiguracja aplikacyjna

Katalog na stałe konfiguracje współdzielone przez aplikację.

## Zawartość

- `breakpoints.ts` — centralna definicja breakpointów dla UI i hooków responsywnych.

## Zasady

- Trzymaj tu tylko dane konfiguracyjne, bez logiki domenowej.
- Używaj eksportów typowanych (`as const`), aby wymusić spójność nazw breakpointów.
