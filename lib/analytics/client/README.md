## Warstwa klienta analityki

Solidna, nieblokująca warstwa po stronie klienta odpowiedzialna za obsługę zdarzeń analitycznych w przeglądarce. Zawiera kolejkowanie w pamięci, batchowanie, mechanizmy ponawiania oraz bezproblemową integrację z Google Tag Manager (GTM) przy minimalnym wpływie na doświadczenie użytkownika.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Architektura](#architektura)
- [Moduły](#moduły)
  - [event.client.ts](#eventclientts)
  - [queue.client.ts](#queueclientts)
  - [session.client.ts](#sessionclientts)
  - [tracking.client.ts](#trackingclientts)
- [Obsługa błędów](#obsługa-błędów)
- [Decyzje projektowe](#decyzje-projektowe)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd

Warstwa kliencka odpowiada wyłącznie za zbieranie zdarzeń i delegowanie ich dalej. Nie zapisuje danych bezpośrednio do bazy danych; zamiast tego przekazuje payload do core/sender. Całe przetwarzanie kolejki odbywa się asynchronicznie, dzięki czemu renderowanie UI nigdy nie jest blokowane.

## Struktura

```text
client/
├─ event.client.ts       # Publiczne API: trackEvent()
├─ queue.client.ts       # Silnik kolejki + batchowanie + retry
├─ session.client.ts     # Generowanie sesji (sessionStorage)
└─ tracking.client.ts    # Integracja z GTM (dataLayer)
```

## Architektura

Wewnętrzny przepływ zdarzenia analitycznego gwarantuje nieblokujące działanie UI:

```text
Komponent / Hook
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

## Moduły

### event.client.ts
- **Opis**: Udostępnia publiczne API do śledzenia zdarzeń po stronie klienta.
- **Odpowiedzialność**: Przekazuje zdarzenia do kolejki, obsługuje błędy przez `createAppError` i zapobiega bezpośredniej komunikacji z backendem.
- **Użycie:**

```ts
trackEvent({
  event: "page_view",
  page: "home",
});
```

### queue.client.ts
- **Opis**: Główny silnik kolejki zdarzeń oparty o kolejkę w pamięci (`eventQueue`).
- **Mechanika**:
  - Grupuje maksymalnie 10 zdarzeń w batchu.
  - Wysyła batche co 2000 ms.
  - Limit kolejki to 500 zdarzeń.
  - Mechanizm retry obsługiwany jest głównie w core/sender.
- **Zabezpieczenia**:
  - **Limit kolejki**: jeśli liczba zdarzeń przekroczy `MAX_QUEUE`, nowe zdarzenia są odrzucane i logowane.
  - **Retry**: jeśli `sendBatch` rzuci wyjątek, batch wraca na początek kolejki, a błąd jest raportowany przez `createAppError`.
- **Konfiguracja**:

```ts
const BATCH_INTERVAL = 2000; // ms
const MAX_BATCH = 10;
const MAX_QUEUE = 500;
```

(Uwaga: wartości można bezpiecznie dostosować dla większego ruchu).

### session.client.ts
- **Opis**: Generuje i utrzymuje unikalny identyfikator sesji.
- **Mechanika**: Sprawdza w `sessionStorage`, czy istnieje `sessionId`. Jeśli nie, generuje nowy przez `crypto.randomUUID()` i zapisuje go.
- **Użycie:**

```ts
const sessionId = getSessionId();
```

(Uwaga: `sessionId` może być dołączane do payloadów zdarzeń).

### tracking.client.ts
- **Opis**: Zarządza integracją z Google Tag Manager / dataLayer.
- **Funkcje**:

`trackContactStep(step)`

```ts
trackContactStep({ step: 1, title: "Kontakt" });

// Wysyła:
// { event: "contact_step_view", step: 1, title: "Kontakt" }
```

`trackContactSubmit()`

```ts
trackContactSubmit();

// Wysyła:
// { event: "contact_submit_success" }
```

## Obsługa błędów

Warstwa kliencka celowo nie używa `console.error`. Zamiast tego wszystkie błędy są kierowane do centralnego handlera:

```ts
createAppError({
  code: ErrorCode.ANALYTICS_ERROR,
});
```

**Korzyści**:
- Spójne logowanie.
- Scentralizowane możliwości monitoringu.
- Łatwa integracja z narzędziami zewnętrznymi (Sentry, Logtail itp.).

## Decyzje projektowe

Dlaczego kolejka w pamięci?

**Zalety**:
- Całkowicie nieblokujące działanie dla UI.
- Minimalny narzut opóźnienia.
- Batchowanie znacząco zmniejsza liczbę zapytań sieciowych.
- Mechanizmy retry zwiększają niezawodność.

**Ograniczenia**:
- Kolejka jest czyszczona po przeładowaniu strony.
- Brak trwałości offline (w przyszłości możliwe rozszerzenie np. o IndexedDB).

## Dobre praktyki

1. Używaj wyłącznie publicznego API: w komponentach korzystaj z `trackEvent()`.
2. Nie omijaj kolejki: nigdy nie wywołuj `sendBatch()` bezpośrednio.
3. Brak bezpośrednich zapisów do bazy: klient nie powinien zapisywać danych bezpośrednio.
4. Restrykcyjna obsługa błędów: nie używaj `console.error` — zawsze `createAppError`.
5. Typowanie: nowe zdarzenia dodawaj w `core/types.ts`, nie w warstwie klienta.
