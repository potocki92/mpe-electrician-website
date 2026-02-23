## Warstwa Analytics Server
Warstwa `server` systemu analitycznego odpowiada za końcowe przetwarzanie, wzbogacanie i utrwalanie danych trackingowych. Jest pomostem między pipeline analitycznym a bazą Supabase, zapewniając bezpieczne śledzenie po stronie serwera, detekcję urządzenia oraz bezpieczny wrapper zapisu.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Architektura](#architektura)
- [Moduły](#moduły)
  - [analytics.server.ts](#analyticsserverts)
  - [enrich.server.ts](#enrichserverts)
  - [event.registry.ts](#eventregistryts)
  - [sender.server.ts](#senderserverts)
  - [store.server.ts](#storeserverts)
  - [tracking.server.ts](#trackingserverts)
- [Obsługa błędów i bezpieczeństwo](#obsługa-błędów-i-bezpieczeństwo)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd
Warstwa realizuje dwa niezależne przepływy:
1. **Przetwarzanie batchy klienta**: odbiór paczek zdarzeń z warstwy `core`, wzbogacenie ich domyślnymi danymi serwerowymi i bezpieczny zapis do bazy.
2. **Śledzenie natywne serwera**: generowanie, wzbogacanie i zapis zdarzeń powstających wyłącznie po stronie backendu (np. API, webhooki, akcje zabezpieczone).

Wszystkie operacje bazodanowe wykorzystują klienta Supabase Admin, aby bezpiecznie wykonywać zapis po stronie serwera z pominięciem ograniczeń RLS.

## Struktura
```txt
server/
├─ analytics.server.ts    # Bezpośredni insert do Supabase
├─ enrich.server.ts       # Wzbogacanie payloadów zdarzeń serwerowych
├─ event.registry.ts      # Rejestr dozwolonych zdarzeń serwerowych
├─ sender.server.ts       # Rejestracja sendera dla kolejki core
├─ store.server.ts        # Wrapper obsługi błędów dla zapisu
└─ tracking.server.ts     # Publiczne API dla zdarzeń backendowych
```

## Architektura
Warstwa `server` działa w dwóch pipeline’ach, zależnie od źródła zdarzenia.

1. Zdarzenia klienta (przez kolejkę)
```txt
core/queue
       ↓
sender.server.ts (zarejestrowany sender)
       ↓
enrichEventsWithGeo() (domyślnie "unknown")
       ↓
storeAnalyticsBackend() [store.server.ts]
       ↓
storeAnalyticsEvents() [analytics.server.ts] -> Supabase
```

2. Zdarzenia serwerowe (bezpośrednio)
```txt
trackServerEvent(key, options) [tracking.server.ts]
       ↓
lookup w SERVER_EVENT_REGISTRY
       ↓
enrichServerEvent() (urządzenie, timestamp, fallback geo)
       ↓
storeAnalyticsBackend() [store.server.ts]
       ↓
storeAnalyticsEvents() [analytics.server.ts] -> Supabase
```

## Moduły
### analytics.server.ts
- **Opis**: Najniższa warstwa komunikacji z bazą danych.
- **Odpowiedzialność**: Mapuje wewnętrzną tablicę `TrackEventWithGeo` do schematu tabeli `analytics_events` w Supabase.
- **Bezpieczeństwo**: Używa `createAdminClient()` do zapisu bez blokad RLS. Błędy przekazuje wyżej (throw), aby były opakowane przez wyższe warstwy.

### enrich.server.ts
- **Opis**: Wzbogaca payloady dla zdarzeń tworzonych po stronie serwera.
- **Mechanika**:
  - Przyjmuje bazowy payload i opcjonalne `options` (`sessionId`, `userAgent`).
  - Ustala `sessionId` z priorytetem: `options.sessionId` → `payload.sessionId` → `::1`.
  - Wyznacza typ urządzenia (`mobile` / `desktop`) na podstawie user-agenta.
  - Dodaje bezpieczne wartości fallback geolokalizacji (`unknown`) oraz aktualny `timestamp` w ISO.

### event.registry.ts
- **Opis**: Scentralizowany rejestr dozwolonych kluczy zdarzeń serwerowych.
- **Mechanika**:
  - Definiuje `ServerEventKey`.
  - Udostępnia fabryki payloadów dla kluczy jednostkowych.
  - Wspiera tryb specjalny `BULK_EVENTS` obsługiwany bezpośrednio przez `tracking.server.ts`.

### sender.server.ts
- **Opis**: Integruje ogólny mechanizm kolejki (`core/queue`) z mechanizmem zapisu po stronie serwera.
- **Mechanika**:
  - Rejestruje asynchronicznego sendera przez `registerSender`.
  - Dla batchy klienta stosuje domyślne geo (`unknown`) i deleguje zapis do `storeAnalyticsBackend`.

### store.server.ts
- **Opis**: Bezpieczny wrapper dla operacji zapisu do bazy.
- **Mechanika**:
  - Wywołuje `storeAnalyticsEvents`.
  - Każdy błąd bazy opakowuje do spójnego `createAppError` z kodem `ANALYTICS_ERROR` i metadanymi zdarzeń.

### tracking.server.ts
- **Opis**: Publiczne API do śledzenia zdarzeń backendowych.
- **Mechanika**:
  - Udostępnia `trackServerEvent(key, options)`.
  - Dla kluczy standardowych korzysta z `SERVER_EVENT_REGISTRY`.
  - Dla `BULK_EVENTS` wymaga podania tablicy `options.events`.
  - Każdy payload wzbogaca przez `enrichServerEvent`, a następnie zapisuje przez `storeAnalyticsBackend`.
  - Błędy opakowuje do `createAppError`, zachowując kontekst (`key`, `options`).

## Obsługa błędów i bezpieczeństwo
- **Supabase Admin Client**: Zapis działa po roli serwisowej, co gwarantuje możliwość rejestrowania analityki bez aktywnej sesji użytkownika.
- **Izolacja awarii**: `store.server.ts` przechwytuje błędy DB i standaryzuje je do formatu błędu aplikacyjnego.
- **Ścisły rejestr**: `tracking.server.ts` pozwala na śledzenie tylko zarejestrowanych zdarzeń (poza jawnie obsługiwanym trybem `BULK_EVENTS`), co ogranicza „śmieciowe” dane.

## Dobre praktyki
1. **Pracuj przez rejestr**: nowe zdarzenia serwerowe najpierw dodawaj do `SERVER_EVENT_REGISTRY`.
2. **Przekazuj user-agent**: gdy to możliwe, uzupełniaj `options.userAgent`, aby poprawić jakość danych o urządzeniu.
3. **Omijaj bezpośrednie inserty**: nie wywołuj `storeAnalyticsEvents` bezpośrednio z logiki biznesowej; używaj `trackServerEvent` lub `storeAnalyticsBackend`.
