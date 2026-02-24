# `modules/notification` — use case wysyłki powiadomień backendowych

Moduł `modules/notification` udostępnia prosty, stabilny kontrakt do uruchamiania powiadomień przez adapter backendowy i zapewnia spójne mapowanie błędów do warstwy aplikacyjnej.

## Spis treści
- [Cel modułu](#cel-modułu)
- [Struktura](#struktura)
- [Plik i funkcja](#plik-i-funkcja)
- [Kontrakt](#kontrakt)
- [Przepływ](#przepływ)
- [Obsługa błędów](#obsługa-błędów)
- [Przykłady](#przykłady)
- [Wskazówki rozwojowe](#wskazówki-rozwojowe)

## Cel modułu

Funkcja `sendNotificationUseCase`:
- przyjmuje `NotificationPayload` i `sessionId`,
- wywołuje `sendNotificationBackend(data)`,
- normalizuje sukces do `{ notified: true }`,
- mapuje błędy i niepowodzenia backendu do `NETWORK`.

## Struktura

```txt
modules/notification/
├─ notification.usecase.ts
└─ README.md
```

## Plik i funkcja

### `notification.usecase.ts`
Plik: [`modules/notification/notification.usecase.ts`](./notification.usecase.ts)

#### `sendNotificationUseCase(data, sessionId)`
**Sygnatura logiczna:**
```ts
sendNotificationUseCase(
  data: NotificationPayload,
  sessionId: string,
): Promise<{ notified: true }>
```

**Opis działania:**
1. wywołuje adapter backendowy (`sendNotificationBackend`),
2. sprawdza `res.success`,
3. przy sukcesie zwraca `{ notified: true }`,
4. przy błędzie tworzy `AppError` z `registryKey: "NETWORK"`.

## Kontrakt

### Input
```ts
{
  data: NotificationPayload;
  sessionId: string;
}
```

### Output
```ts
{
  notified: true;
}
```

## Przepływ

```txt
Caller (API / Use case)
       ↓
sendNotificationUseCase(data, sessionId)
       ↓
sendNotificationBackend(data)
       ↓
- success=true  -> { notified: true }
- success=false -> AppError(NETWORK)
- exception     -> AppError(NETWORK)
```

## Obsługa błędów

Scenariusze mapowane do `NETWORK`:
- backend zwraca `success: false`,
- wyjątek runtime przy wywołaniu adaptera,
- błąd transportu HTTP/API.

Do `meta` trafia:
- `payload: data`,
- `sessionId`.

To ułatwia korelację błędów z konkretną próbą wysyłki.

## Przykłady

### Użycie w kodzie aplikacji
```ts
import { sendNotificationUseCase } from "@/modules/notification/notification.usecase";

await sendNotificationUseCase(
  {
    subject: "Nowy lead",
    message: "Użytkownik wysłał formularz kontaktowy",
  },
  "session_123",
);
```

### Integracja w route handlerze
```ts
import { sendNotificationUseCase } from "@/modules/notification/notification.usecase";

export async function POST(req: Request) {
  const { payload, sessionId } = await req.json();
  const result = await sendNotificationUseCase(payload, sessionId);
  return Response.json(result);
}
```

## Wskazówki rozwojowe

- Rozszerzaj typ `NotificationPayload` po stronie adaptera `lib/api`.
- Nie duplikuj logiki retry w module — trzymaj ją w warstwie infra.
- Zachowuj ten sam kontrakt wyjścia (`{ notified: true }`) dla kompatybilności.
