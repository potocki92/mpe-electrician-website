## Warstwa Analytics Core
Warstwa `core` systemu analitycznego pełni rolę centralnego silnika przetwarzania, kolejkowania, wzbogacania i wysyłania zdarzeń. Łączy śledzenie po stronie klienta z zapisem danych na backendzie, zapewniając niezawodne dostarczanie dzięki mechanizmom ponawiania, enrichmentowi payloadu oraz wstrzykiwaniu zależności dla funkcji wysyłającej.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Architektura](#architektura)
- [Moduły](#moduły)
  - [events.ts](#eventsts)
  - [queue.ts](#queuets)
  - [sender.ts](#senderts)
  - [enrich.ts](#enrichts)
- [Obsługa błędów i odporność](#obsługa-błędów-i-odporność)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd
Warstwa `core` została zaprojektowana jako odporna i nieblokująca. Odpowiada za agregowanie zdarzeń do batchy, przetwarzanie interwałowe oraz automatyczne ponawianie po błędach sieciowych lub serwerowych. Dzięki rozdzieleniu logiki kolejki od właściwej logiki wysyłki (`registerSender`) zachowuje ścisły podział odpowiedzialności i pozwala elastycznie oddzielać granice klient/serwer.

## Struktura
```txt
core/
├─ enrich.ts        # Wzbogacanie payloadu (geo, timestamp, sessionId)
├─ events.ts        # Publiczne API: trackEvent()
├─ queue.ts         # Kolejka in-memory, batchowanie i przetwarzanie interwałowe
├─ sender.ts        # Wysyłka batchy z retry i raportowaniem błędów
└─ types.ts         # Definicje TypeScript (payloady, dane geolokalizacyjne)
```

## Architektura
Cykl życia zdarzenia analitycznego w warstwie `core` przebiega asynchronicznie:

```txt
Klient / Komponent
       ↓
trackEvent(payload)      [events.ts]
       ↓
enqueueEvent()           [queue.ts]
       ↓
processQueue()           [queue.ts] -> Batche po 10, co 2000 ms
       ↓
sendBatch(batch)         [sender.ts] -> Retry do 3 prób przy błędzie
       ↓
storeAnalyticsBackend()  [Backend Storage]
```

## Moduły

### events.ts
- **Opis**: Udostępnia główną funkcję publiczną do śledzenia zdarzeń.
- **Odpowiedzialność**: Działa jako lekki wrapper, który przekazuje przychodzący payload bezpośrednio do silnika kolejki (`enqueueEvent` w `queue.ts`).

### queue.ts
- **Opis**: Stanowy silnik kolejki odpowiedzialny za batchowanie i harmonogram przetwarzania.
- **Mechanika**:
  - Utrzymuje kolejkę `eventQueue` w pamięci procesu.
  - Przetwarza zdarzenia w batchach po 10 (`BATCH_SIZE`).
  - Automatycznie próbuje opróżnić kolejkę co 2000 ms (`BATCH_INTERVAL`).
- **Wstrzykiwanie zależności**:
  - Korzysta z `registerSender(fn)`, aby środowisko (np. konfiguracja serwera/klienta) mogło zdefiniować sposób wysyłki zdarzeń, pozostawiając kolejkę niezależną od warstwy sieciowej.
- **Mechanizmy bezpieczeństwa**:
  - Gdy zarejestrowany sender rzuci wyjątek, batch wraca na początek kolejki (`unshift`), co minimalizuje ryzyko utraty danych.

### sender.ts
- **Opis**: Odpowiada za sieciową transmisję batchy zdarzeń do backendu.
- **Mechanika**:
  - Implementuje rekurencyjny mechanizm ponawiania.
  - Przy błędzie czeka 500 ms (`RETRY_DELAY`) i próbuje ponownie.
  - Ogranicza retry do 3 prób (`MAX_RETRIES`).
- **Obsługa błędów**:
  - Po wyczerpaniu retry raportuje szczegółowy błąd przez `createAppError` z kodem `ANALYTICS_ERROR`, dołączając metadane (liczba prób i rozmiar batcha).

### enrich.ts
- **Opis**: Narzędzie do standaryzacji i wzbogacania danych zdarzeń przed zapisem.
- **Mechanika**:
  - `enrichEventsWithGeo` mapuje batch zdarzeń i dodaje kontekst przestrzenny oraz czasowy.
  - Dodaje świeży znacznik czasu ISO (`timestamp`).
  - Wstrzykuje dane geo (`country`, `region`, `city`).
  - Zapewnia obecność `sessionId`, domyślnie `::1` (fallback localhost/IPv6).

## Obsługa błędów i odporność
Warstwa została zaprojektowana z myślą o niestabilności sieci:
- **Natychmiastowe retry**: `sender.ts` przechwytuje błędy transportowe i ponawia wysyłkę do 3 razy z opóźnieniem.
- **Fallback kolejki**: Jeżeli sender ostatecznie zawiedzie (lub rzuci nieobsłużony wyjątek), `queue.ts` przywraca nieprzesłany batch na początek kolejki, aby ponowić próbę w kolejnym cyklu.
- **Spójne logowanie**: Błędy krytyczne trafiają do scentralizowanego handlera (`createAppError`), co zapobiega nieobsłużonym odrzuceniom Promise i ułatwia obserwowalność.

## Dobre praktyki
- **Rejestracja sendera**: Zawsze wywołuj `registerSender` podczas inicjalizacji aplikacji (najczęściej z `sendBatch`), aby kolejka miała aktywny mechanizm dispatch.
- **Struktura zdarzeń**: Polegaj na `enrich.ts` przy nadawaniu `timestamp`, zamiast ufać zegarowi klienta (eliminuje rozjazdy czasu między urządzeniami).
- **Strojenie kolejki**: `BATCH_SIZE` i `BATCH_INTERVAL` można dopasować do ruchu; domyślnie 10 zdarzeń / 2 sekundy to bezpieczny balans dla typowego ruchu webowego.
