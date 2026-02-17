## Analytics Client Layer

Warstwa client odpowiada za obsługę zdarzeń analitycznych po stronie przeglądarki.

Jej główne zadania:
- kolejkowanie eventów (in-memory queue)
- batchowanie
- retry przy błędach
- minimalny wpływ na UX
- integracja z GTM (dataLayer)
- generowanie sessionId

Ta warstwa nie zapisuje danych bezpośrednio do bazy — deleguje wysyłkę do core/sender.

## Struktura folderu

```
client/
├─ event.client.ts       # Publiczne API: trackEvent()
├─ queue.client.ts        # Kolejka + batching + retry
├─ session.client.ts      # sessionId (localStorage)
└─ tracking.client.ts     # Integracja z GTM (dataLayer)
```

## Architektura działania

```
Component / Hook
       ↓
trackEvent(payload)
       ↓
enqueueEvent()
       ↓
processQueue()
       ↓
sendBatch()
       ↓
storeAnalyticsBackend()
```
Kolejka działa asynchronicznie i nie blokuje renderowania UI.

## event.client.ts

### trackEvent(payload)

Publiczna funkcja do trackowania zdarzeń po stronie klienta.
```ts
trackEvent({
  event: "page_view",
  page: "home",
});
```
**Odpowiedzialność**:
- przekazanie eventu do kolejki
- obsługa błędów przez **createAppError**
- brak bezpośredniej komunikacji z backendem

## queue.client.ts

Silnik kolejki eventów.
### Mechanizm działania
- Kolejka w pamięci (eventQueue)
- Batch maksymalnie 10 eventów
- Wysyłka co 2000ms
- Retry obsługiwany w core/sender
- Limit kolejki: 500 eventów

### Zabezpieczenia

#### Limit kolejki

Jeśli liczba eventów przekroczy `MAX_QUEUE`, event zostaje odrzucony i logowany przez:

#### Retry

Jeżeli `sendBatch` rzuci wyjątek:
- batch wraca na początek kolejki
- błąd jest raportowany przez createAppError

### Konfiguracja
```ts 
const BATCH_INTERVAL = 2000; // ms
const MAX_BATCH = 10;
const MAX_QUEUE = 500;
```
Można bezpiecznie dostosować pod większy ruch.

## session.client.ts

### getSessionId()

Generuje i przechowuje identyfikator sesji w `localStorage`.

#### Zasada działania:
- jeśli `sessionId` istnieje → zwróć
- jeśli nie → wygeneruj crypto.`randomUUID()`
- apisz w `localStorage`

#### Przykład:
```ts
const sessionId = getSessionId();
```
`SessionId` może być przekazywane w payloadzie eventów.


## tracking.client.ts

Integracja z Google Tag Manager / dataLayer.

### trackContactStep(step)
```ts
trackContactStep({ step: 1, title: "Kontakt" });
```
**Wysyła:**
```ts
{
  event: "contact_step_view",
  step: ...
}
```
### trackContactSubmit()
```ts
trackContactSubmit();
```
**Wysyła:**
```ts
{
  event: "contact_submit_success"
}
```

## Obsługa błędów

Warstwa client nie używa bezpośrednio `console.error`.

Wszystkie błędy są raportowane przez:
```ts
createAppError({
  code: ErrorCode.ANALYTICS_ERROR,
})
```
**Zalety:**
- spójne logowanie
- możliwość centralnego monitoringu
- łatwe rozszerzenie (Sentry / Logtail / itp.)

## Dlaczego in-memory queue?

**Zalety:**
- brak blokowania UI
- minimalne opóźnienie
- batchowanie zmniejsza ilość requestów
- retry zwiększa niezawodność

**Ograniczenia:**
- kolejka znika przy reloadzie strony
- brak offline persistence (można rozszerzyć o IndexedDB)

## Najlepsze praktyki
1. Używaj wyłącznie `trackEvent()` w komponentach.
2. Nie wywołuj `sendBatch()` bezpośrednio.
3.	Nie zapisuj danych bezpośrednio z klienta do DB.
4.	Nie używaj `console.error` — zawsze createAppError.
5.	Dodawaj nowe eventy w core/types.ts, nie w client.