# `lib/error` — Centralna warstwa obsługi błędów

Warstwa `lib/error` definiuje spójny, skalowalny i przewidywalny model błędów dla całej aplikacji (route handlers, use-case’y backendowe, integracje zewnętrzne oraz logowanie techniczne).

Jej główne cele:
- **Unifikacja kontraktu błędów** (`code`, `userMessage`, `meta`, `cause`).
- **Standaryzacja mapowania domena → HTTP**.
- **Scentralizowane logowanie i raportowanie** (z zachowaniem kontekstu).
- **Łatwa rozbudowa** o kolejne typy błędów i integracje monitorujące.

---

## Spis treści
- [Architektura i przepływ](#architektura-i-przepływ)
- [Struktura folderu](#struktura-folderu)
- [Opis plików (szczegółowo)](#opis-plików-szczegółowo)
  - [`error.types.ts`](#errortypests)
  - [`error.registry.ts`](#errorregistryts)
  - [`error.ts`](#errorts)
  - [`error.utils.ts`](#errorutilsts)
  - [`error.logger.ts`](#errorloggerts)
  - [`error.report.ts`](#errorreportts)
  - [`getStatusFromCode.ts`](#getstatusfromcodets)
  - [`toNextResponse.ts`](#tonextresponsets)
- [Praktyczny flow użycia](#praktyczny-flow-użycia)
- [Dobre praktyki i rozszerzanie modułu](#dobre-praktyki-i-rozszerzanie-modułu)

---

## Architektura i przepływ

Typowy przepływ błędu w backendzie:

```txt
Kod domenowy / API
      ↓
createAppError(...)            [error.utils.ts]
      ↓
AppError                       [error.ts]
      ↓
reportError(...)               [error.report.ts]
      ↓
logError(...)                  [error.logger.ts]
      ↓
toNextResponse(...)            [toNextResponse.ts]
      ↓
JSON { success: false, error, code } + status HTTP
```

Dzięki temu każdy błąd może zostać:
1. opakowany w ten sam model (`AppError`),
2. zalogowany jednolitym formatem,
3. zwrócony klientowi w przewidywalnym shape API.

---

## Struktura folderu

```txt
lib/error/
├─ README.md              # Dokumentacja modułu
├─ index.ts               # Barrel — publiczne API (@/lib/error)
├─ error.registry.ts      # JEDYNE źródło prawdy: kody + ikony + komunikaty
├─ error.types.ts         # ErrorCode/ERROR_ICONS (wyprowadzane z registry), AppErrorOptions
├─ error.ts               # Klasa AppError (rdzeń modelu błędu)
├─ error.utils.ts         # Fabryka createAppError
├─ error.logger.ts        # Strukturalne logowanie (z obsługą circular refs)
├─ error.report.ts        # Warstwa raportowania i punkt rozszerzeń (np. Sentry)
├─ getStatusFromCode.ts   # Mapowanie kodów domenowych na HTTP status
└─ toNextResponse.ts      # Konwersja błędu do NextResponse JSON
```

---

## Opis plików (szczegółowo)

### `error.types.ts`
**Rola:** kontrakt typów dla całego subsystemu błędów.

**Zawiera:**
- `ErrorCode` — typ wyprowadzony z kluczy `ERROR_REGISTRY` (`keyof typeof`).
- `ERROR_ICONS` — mapowanie `ErrorCode -> emoji`, wyprowadzane z registry.
- `AppErrorOptions` — zestandaryzowane opcje inicjalizacji błędu.

**Dlaczego ważne:**
- Typy są wyprowadzane z jednego źródła (`ERROR_REGISTRY`), więc nie mogą się rozjechać.
- Pomaga uniknąć literówek i niespójnych stringów w całym kodzie.

---

### `error.registry.ts`
**Rola:** centralny katalog deskryptorów błędów.

**Zawiera:**
- `ErrorDescriptor` — opis pojedynczego wpisu w rejestrze.
- `ERROR_REGISTRY` — gotowe konfiguracje: kod, ikona, domyślny `userMessage`.

**Dlaczego ważne:**
- Pozwala oddzielić logikę aplikacji od warstwy treści komunikatów.
- Ułatwia internacjonalizację i zmianę copy w jednym miejscu.

---

### `error.ts`
**Rola:** implementuje klasę `AppError` rozszerzającą natywny `Error`.

**Najważniejsze elementy:**
- `code` — kod domenowy błędu.
- `userMessage` — komunikat przeznaczony dla użytkownika.
- `meta` — dane diagnostyczne.
- `icon` — ikona pomocnicza używana m.in. w logach.

**Dodatkowo:**
- Konstruktor wspiera `registryKey`, dzięki czemu może pobrać domyślne wartości z `ERROR_REGISTRY`.
- `toString()` zwraca czytelny zapis błędu do diagnostyki.

---

### `error.utils.ts`
**Rola:** wygodna fabryka `createAppError`.

**Co robi:**
- Buduje `AppError` na bazie kodu lub wpisu z registry.
- Pozwala nadpisać komunikaty i metadane.
- Domyślnie **nie** loguje — logowanie następuje raz, przy przechwyceniu błędu (`log: true`, jeśli potrzebne od razu).

**Korzyść:**
- Jeden punkt tworzenia błędów = mniejsza niespójność i krótszy kod.

---

### `error.logger.ts`
**Rola:** strukturalne logowanie błędów do JSON.

**Kluczowe mechanizmy:**
- `serializeWithCircularSupport` — bezpieczna serializacja obiektów z referencjami cyklicznymi.
- Rozpoznawanie `Error` oraz dowolnych „non-error throws”.
- Wzbogacanie logu o `timestamp`, `context`, `meta`, `stack`, `cause`, `details`.

**Dlaczego ważne:**
- Zapobiega utracie informacji przy trudnych do odtworzenia błędach.
- Ułatwia indeksowanie logów w narzędziach observability.

---

### `error.report.ts`
**Rola:** adapter raportowania błędów.

**Co robi:**
- Przyjmuje `unknown` i normalizuje sposób raportowania.
- Dla `AppError` przekazuje do logera kod, user message i meta.
- Dla nieznanych wartości opakowuje je do bezpiecznego `Error`.

**Dlaczego ważne:**
- To naturalny punkt integracji z Sentry/Datadog/OpenTelemetry.

---

### `getStatusFromCode.ts`
**Rola:** mapowanie kodów domenowych na statusy HTTP.

**Przykładowe mapowania:**
- `VALIDATION_ERROR` / `BAD_REQUEST` → `400`
- `AUTH_ERROR` → `401`
- `PERMISSION_DENIED` → `403`
- `NOT_FOUND` → `404`
- `RATE_LIMIT` → `429`
- Błędy integracyjne/systemowe → `500`

**Dlaczego ważne:**
- Zapewnia spójne API contract dla frontendu i konsumentów endpointów.

---

### `toNextResponse.ts`
**Rola:** finalna translacja błędu do odpowiedzi HTTP (`NextResponse`).

**Co robi:**
- Raportuje błąd przez `reportError`.
- Rozpoznaje `AppError`, natywny `Error` oraz inne wartości.
- Zwraca spójny payload JSON:
  - `success: false`
  - `error: <komunikat>`
  - `code: <kod błędu>`

**Dlaczego ważne:**
- Standaryzuje odpowiedzi błędów we wszystkich route handlerach.

---

## Praktyczny flow użycia

```ts
import { createAppError } from "@/lib/error/error.utils";
import { toNextResponse } from "@/lib/error/toNextResponse";

try {
  // ... logika
  throw createAppError({
    registryKey: "VALIDATION_ERROR",
    meta: { field: "email" },
  });
} catch (err) {
  return toNextResponse(err, { context: "POST /api/contact" });
}
```

---

## Dobre praktyki i rozszerzanie modułu

1. **Nowy kod błędu dodawaj w 1 miejscu — `ERROR_REGISTRY` (`error.registry.ts`).**
   `ErrorCode` oraz `ERROR_ICONS` są z niego wyprowadzane automatycznie.
2. **Status HTTP aktualizuj w `getStatusFromCode.ts`** — nie mapuj statusów ad-hoc w endpointach.
3. **Do klienta trafia tylko `userMessage` (dla `AppError`) lub ogólny komunikat** — techniczny `message` i `meta` zostają w logach, nie w odpowiedzi HTTP.
4. **W `meta` zapisuj dane debugowe bez danych wrażliwych** — `meta` nie jest zwracane klientowi.
5. **Błąd jest logowany raz** — przy przechwyceniu w `reportError`/`toNextResponse`. `createAppError` domyślnie nie loguje (użyj `log: true`, jeśli tworzysz błąd bez rzucania).
6. **Traktuj `error.report.ts` jako jedyny punkt integracji z systemami monitoringu**.
