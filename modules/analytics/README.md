# `modules/analytics` — use case zapisu analityki serwerowej

Moduł `modules/analytics` udostępnia pojedynczy punkt wejścia do zapisu eventów po stronie serwera i standaryzuje obsługę błędów dla warstwy aplikacyjnej.

## Spis treści
- [Cel modułu](#cel-modułu)
- [Struktura](#struktura)
- [Pliki i funkcje](#pliki-i-funkcje)
  - [`analytics.usecase.ts`](#analyticsusecasets)
- [Kontrakt use case](#kontrakt-use-case)
- [Przepływ wykonania](#przepływ-wykonania)
- [Obsługa błędów](#obsługa-błędów)
- [Przykłady użycia](#przykłady-użycia)
- [Rozszerzanie modułu](#rozszerzanie-modułu)

## Cel modułu

Use case `trackAnalyticsUseCase`:
- przyjmuje batch zdarzeń i `sessionId`,
- deleguje zapis do `trackServerEvent` z warstwy `lib/analytics/server`,
- zwraca jednolity wynik `{ tracked: true }`,
- mapuje błędy do `ANALYTICS_ERROR`.

## Struktura

```txt
modules/analytics/
├─ analytics.usecase.ts   # publiczny use case trackowania
└─ README.md
```

## Pliki i funkcje

### `analytics.usecase.ts`
Plik: [`modules/analytics/analytics.usecase.ts`](./analytics.usecase.ts)

#### `trackAnalyticsUseCase(events, sessionId)`
**Opis:** zapisuje batch zdarzeń po stronie serwera przez `trackServerEvent("BULK_EVENTS", ...)`.

**Sygnatura logiczna:**
```ts
trackAnalyticsUseCase(events: any[], sessionId: string): Promise<{ tracked: true }>
```

**Parametry:**
- `events` — tablica eventów do utrwalenia,
- `sessionId` — identyfikator sesji powiązany z eventami.

**Zwraca:**
- `{ tracked: true }` po poprawnym zapisie.

**Rzuca błędy:**
- `AppError` z `registryKey: "ANALYTICS_ERROR"`, gdy zapis nie powiedzie się.

## Kontrakt use case

### Input
```ts
{
  events: any[];
  sessionId: string;
}
```

### Output
```ts
{
  tracked: true;
}
```

## Przepływ wykonania

```txt
Caller (API / inny moduł)
        ↓
trackAnalyticsUseCase(events, sessionId)
        ↓
trackServerEvent("BULK_EVENTS", { sessionId, events })
        ↓
- sukces   -> { tracked: true }
- błąd     -> createAppError(ANALYTICS_ERROR)
```

## Obsługa błędów

Moduł stosuje wzorzec „catch and rethrow”:
1. łapie każdy wyjątek z adaptera analityki,
2. tworzy `createAppError({ registryKey: "ANALYTICS_ERROR", ... })`,
3. dołącza `meta: { events, sessionId }` dla diagnostyki.

To upraszcza observability i daje spójny format błędów dla całej aplikacji.

## Przykłady użycia

### Podstawowy przykład
```ts
import { trackAnalyticsUseCase } from "@/modules/analytics/analytics.usecase";

await trackAnalyticsUseCase(
  [{ type: "CONTACT_FORM_SENT", payload: { source: "landing" } }],
  "session_123",
);
```

### Integracja w API route
```ts
import { trackAnalyticsUseCase } from "@/modules/analytics/analytics.usecase";

export async function POST(req: Request) {
  const { events, sessionId } = await req.json();
  const result = await trackAnalyticsUseCase(events, sessionId);
  return Response.json(result);
}
```

## Rozszerzanie modułu

Jeśli chcesz dodać dodatkowe scenariusze (np. dedykowane typy eventów):
- utrzymaj ten sam kontrakt wynikowy lub wyraźnie go wersjonuj,
- doprecyzuj typ `events` (zamiast `any[]`) po stronie `lib/analytics/core/types.ts`,
- nie mieszaj logiki walidacji HTTP z use case — waliduj wyżej (route/orchestrator).
