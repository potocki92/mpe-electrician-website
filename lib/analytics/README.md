# `lib/analytics` — dokumentacja warstw analityki

Ten katalog grupuje kompletny pipeline analityczny aplikacji: od trackowania po stronie klienta, przez logikę kolejkowania i wzbogacania eventów, aż po zapis po stronie serwera.

## Podfoldery

- `client/` — browser tracking, sesja i kolejka eventów.
- `core/` — logika wspólna: typy, enrich, sender i queue.
- `server/` — obsługa backendowa, rejestr eventów, persystencja.

## Plik `utils.ts`

Zawiera helpery wspólne dla warstw analityki (np. operacje na payloadach i normalizacji danych).

## Sugerowany przepływ danych

1. UI wywołuje API client (`trackEvent` / dedykowane trackery).
2. Event trafia do kolejki.
3. Core przetwarza batch, wzbogaca dane i wysyła do backendu.
4. Serwer zapisuje i raportuje ewentualne błędy.

## Dobre praktyki

- Dodawaj nowe eventy najpierw do typów w `core/`.
- Zachowuj separację odpowiedzialności: klient nie powinien znać szczegółów persystencji.
- Utrzymuj idempotentne i odporne na błędy ścieżki serwerowe.
