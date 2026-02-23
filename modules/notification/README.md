# `modules/notification` — use case powiadomień

`modules/notification` odpowiada za wysyłkę powiadomień backendowych w ramach jednolitego kontraktu biznesowego.

## Odpowiedzialność

- wywołanie `sendNotificationBackend` z payloadem,
- normalizacja wyniku (`{ notified: true }`),
- standaryzacja błędów transportowych do `NETWORK`.

## Przepływ

```txt
Caller (np. API/use case)
   ↓
sendNotificationUseCase(payload, sessionId)
   ↓
sendNotificationBackend(payload)
   ↓
- success: { notified: true }
- failure: createAppError(NETWORK)
```

## Kontrakt

### Wejście

- `data: NotificationPayload` — dane powiadomienia,
- `sessionId: string` — kontekst sesji do diagnostyki.

### Wyjście

```ts
{ notified: true }
```

## Obsługa błędów

- nieudana odpowiedź backendu (`success: false`) i wyjątki runtime mapowane są do `NETWORK`,
- `meta` zawiera `payload` i `sessionId`, co pomaga przy analizie incydentów.

## Dobre praktyki

- trzymaj payload mały i serializowalny,
- przekazuj sessionId z warstwy wywołującej,
- nie wywołuj backend API bezpośrednio z komponentów UI — używaj use case.
