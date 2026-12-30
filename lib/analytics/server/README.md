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
  - [store.server.ts](#storeserverts)
  - [tracking.server.ts](#trackingserverts)
- [Obsługa błędów i bezpieczeństwo](#obsługa-błędów-i-bezpieczeństwo)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd
Warstwa realizuje dwa niezależne przepływy:
1. **Przetwarzanie batchy klienta**: endpoint `POST /api/analytics` odbiera paczki wzbogaconych zdarzeń z klienta, nadpisuje geo na podstawie nagłówków żądania i zapisuje je bezpośrednio przez `storeAnalyticsEvents`.
2. **Śledzenie natywne serwera**: generowanie, wzbogacanie i zapis zdarzeń powstających wyłącznie po stronie backendu (np. API, webhooki, akcje zabezpieczone) przez `trackServerEvent`.

Wszystkie operacje bazodanowe wykorzystują klienta Supabase Admin, aby bezpiecznie wykonywać zapis po stronie serwera z pominięciem ograniczeń RLS.

## Struktura
```txt
server/
├─ analytics.server.ts    # Bezpośredni insert do Supabase
├─ enrich.server.ts       # Wzbogacanie payloadów zdarzeń serwerowych
├─ event.registry.ts      # Rejestr dozwolonych zdarzeń serwerowych
├─ store.server.ts        # Wrapper obsługi błędów dla zapisu
└─ tracking.server.ts     # Publiczne API dla zdarzeń backendowych
```

## Architektura
Warstwa `server` działa w dwóch pipeline’ach, zależnie od źródła zdarzenia.

1. Zdarzenia klienta (przez endpoint API)
```txt
POST /api/analytics [app/api/analytics/route.ts]
       ↓
nadpisanie geo z nagłówków żądania (x-vercel-ip-*)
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

### Ochrona publicznego endpointu (migration 004)

- `POST /api/analytics` akceptuje JSON do 16 KiB odczytywany strumieniowo i 1–20 poprawnych zdarzeń.
- `reserve_analytics_budget` (RPC wyłącznie dla service_role) rezerwuje atomowo budżet przed zapisem. Liczniki są współdzielone przez instancje Vercela; nie polegają na pamięci procesu.
- Limity stałych okien: 90 żądań/180 zdarzeń na minutę oraz 400 żądań/1000 zdarzeń na godzinę na sieć; 600 żądań/3000 zdarzeń na minutę i 20 000 żądań/50 000 zdarzeń na dzień na całą aplikację. Okna globalne są w UTC.
- Klucz sieci to HMAC-SHA256 oparty o istniejący serwerowy sekret; IPv6 grupujemy przez /64, IPv4-mapped mapujemy do IPv4. Nagłówek IP zaufany tylko na Vercelu; brak wiarygodnego IP oznacza wspólny kubełek. Nie zapisujemy surowego IP w licznikach ani klucza sieci w zdarzeniach. Wygasłe liczniki są sprzątane przy kolejnym ruchu.
- Przekroczenie limitu: HTTP 429 + Retry-After. Niedostępna baza/limiter: HTTP 503 + Retry-After, bez zapisu. Klient odkłada ponowienie, nie ponawia trwałych błędów 4xx i respektuje cofnięcie zgody.
- Bezpośrednie zapisy do analytics_events i RPC z ról anon/authenticated są zablokowane; istniejąca polityka właściciela pozwalająca odczytać statystyki pozostaje.
- Zastosuj `scripts/004-analytics-rate-limits.sql` przed wdrożeniem kodu. Nie wymaga nowej usługi ani klucza; na środowisku testowym skonfiguruj osobny Supabase przed testami obciążeniowymi.
- To ograniczanie nadużyć, nie dowód tożsamości odwiedzającego. Rozproszony wolny ruch botów może nadal zafałszować statystyki. Rozważ monitorowanie i stopniowe wdrożenie WAF na ścieżce API; nie używaj reguł obejmujących formularz kontaktowy.

### Agregacja dla panelu admina (migration 005)

- `get_admin_analytics_summary(p_days, p_as_of)` zwraca jeden JSON zgodny z `AnalyticsSummary`. Obsługuje 7, 30 i 90 dni; domyślny cutoff to czas serwera, strefa raportowania Europe/Warsaw.
- Funkcja jest `SECURITY INVOKER` ze stałym `search_path`, jawnym sprawdzeniem UUID właściciela (zgodnym z RLS) i grantem EXECUTE tylko dla roli authenticated. Anon oraz inni zalogowani nie otrzymują wyników.
- Liczy dokładne unikalne sesje, zdarzenia, zgłoszenia i rankingi z całego okresu, bez limitu pobierania 20 000 wierszy. Istniejące indeksy created_at wspierają ograniczenie zakresu; lista top 10 dla każdego rankingu pozostaje taka sama. Dni bez zdarzeń są uzupełniane zerami w SQL.
- Odczyt nie zwraca identyfikatorów sesji ani rekordów klientów. Nie zmieniamy sposobu zapisu, danych historycznych czy polityk RLS. Brak cache: odświeżenie pokazuje aktualny stan, w tym zmianę statusu/kosza.
- `lib/analytics/core/summary.ts` pozostaje referencją do testów porównawczych. Zastosuj `scripts/005-admin-analytics-summary.sql` przed wdrożeniem kodu. Przy znaczącej skali rozważ plany EXPLAIN i materializację agregatów, zachowując dokładną kardynalność sesji.
