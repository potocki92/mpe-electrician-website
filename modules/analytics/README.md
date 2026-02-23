# `modules/analytics` — use case analityki

Warstwa `modules/analytics` udostępnia biznesowy punkt wejścia do zapisu zdarzeń analitycznych po stronie serwera.

## Odpowiedzialność

- przyjęcie batcha eventów z sesją,
- delegacja zapisu do `trackServerEvent` (`lib/analytics/server`),
- opakowanie błędów do spójnego formatu aplikacyjnego (`createAppError`).

## Przepływ danych

```txt
API Route / Inny moduł
        ↓
trackAnalyticsUseCase(events, sessionId)
        ↓
trackServerEvent("BULK_EVENTS", { sessionId, events })
        ↓
Zapis analityki po stronie serwera
```

## Kontrakt

### Wejście

- `events: any[]` — tablica zdarzeń do utrwalenia,
- `sessionId: string` — identyfikator sesji użytkownika.

### Wyjście

```ts
{ tracked: true }
```

## Obsługa błędów

- każdy błąd jest mapowany do `ANALYTICS_ERROR`,
- metadane (`events`, `sessionId`) są przekazywane do `meta`, co ułatwia diagnostykę.

## Dobre praktyki

- zachowuj małe, serializowalne payloady eventów,
- dbaj o obecność `sessionId` przed wejściem do use case,
- rozszerzenia typów eventów utrzymuj po stronie `lib/analytics/core/types.ts`.
