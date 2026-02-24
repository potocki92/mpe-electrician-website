# `modules/` — warstwa use case i orkiestracji biznesowej

Katalog `modules/` zawiera **logikę aplikacyjną wysokiego poziomu**: walidację wejścia, mapowanie danych, reguły biznesowe oraz wywołania warstw infrastrukturalnych (`lib/*`).

> Rola tej warstwy: odseparować **„co aplikacja ma zrobić”** od szczegółów transportu (HTTP, UI) i persystencji (DB/API).

## Spis treści
- [Zakres odpowiedzialności](#zakres-odpowiedzialności)
- [Architektura i przepływ](#architektura-i-przepływ)
- [Struktura katalogu](#struktura-katalogu)
- [Moduły](#moduły)
  - [`analytics/`](#analytics)
  - [`contact/`](#contact)
  - [`notification/`](#notification)
- [Standardy projektowe](#standardy-projektowe)
- [Przykład integracji w route handlerze](#przykład-integracji-w-route-handlerze)
- [Checklist przy dodawaniu nowego modułu](#checklist-przy-dodawaniu-nowego-modułu)

## Zakres odpowiedzialności

Warstwa `modules/`:
- przyjmuje dane wejściowe z API/UI,
- waliduje payload i mapuje go do typów domenowych,
- uruchamia reguły biznesowe (duplikaty, limity, workflow),
- deleguje operacje infra do `lib/*`,
- zwraca prosty, stabilny kontrakt dla warstwy wywołującej.

Warstwa `modules/` **nie powinna**:
- zawierać szczegółów HTTP (`NextResponse`, statusy),
- odwoływać się bezpośrednio do komponentów UI,
- mieszać wielu niezależnych use case’ów w jednym pliku.

## Architektura i przepływ

```txt
API Route / Action / Job
          ↓
   modules/* (orchestrator/use case)
          ↓
walidacja → mapowanie → reguły biznesowe
          ↓
      lib/* (DB, analytics, backend API)
          ↓
  wynik biznesowy + spójne AppError
```

## Struktura katalogu

```txt
modules/
├─ analytics/
│  ├─ analytics.usecase.ts
│  └─ README.md
├─ contact/
│  ├─ contact.mapper.ts
│  ├─ contact.orchestrator.ts
│  ├─ contact.usecase.ts
│  ├─ contact.validation.ts
│  └─ README.md
├─ notification/
│  ├─ notification.usecase.ts
│  └─ README.md
└─ README.md
```

## Moduły

### `analytics/`
- Dokumentacja: [`modules/analytics/README.md`](./analytics/README.md)
- Główna funkcja: `trackAnalyticsUseCase(events, sessionId)`
- Cel: serwerowy zapis batcha eventów analitycznych przez adapter `lib/analytics/server`.

### `contact/`
- Dokumentacja: [`modules/contact/README.md`](./contact/README.md)
- Główne funkcje:
  - `contactOrchestrator(payload, sessionId)`
  - `validateContact(input)`
  - `handleContactForm(payload)`
  - `mapContactToLeadInsert(params)`
- Cel: pełny workflow formularza kontaktowego (walidacja → reguły → zapis → analytics).

### `notification/`
- Dokumentacja: [`modules/notification/README.md`](./notification/README.md)
- Główna funkcja: `sendNotificationUseCase(data, sessionId)`
- Cel: wysyłka powiadomień backendowych z jednolitym kontraktem i mapowaniem błędów.

## Standardy projektowe

1. **Single Responsibility** — jeden moduł = jeden scenariusz biznesowy.
2. **Spójne błędy** — mapowanie wyjątków do `createAppError({ registryKey, meta })`.
3. **Jawne kontrakty** — precyzyjne typy wejścia/wyjścia i JSDoc.
4. **Kompozycja zamiast monolitu** — walidacja, mapper i use case jako osobne pliki.
5. **Odporność na błędy** — błędy operacyjne zawierają kontekst (`sessionId`, payload).

## Przykład integracji w route handlerze

```ts
import { contactOrchestrator } from "@/modules/contact/contact.orchestrator";

export async function POST(req: Request) {
  const body = await req.json();
  const sessionId = req.headers.get("x-session-id") ?? "";

  const result = await contactOrchestrator(body, sessionId);

  return Response.json(result);
}
```

## Checklist przy dodawaniu nowego modułu

- [ ] Utworzyć `*.usecase.ts` z jedną odpowiedzialnością.
- [ ] Dodać walidację i/lub mapper, jeśli payload wymaga transformacji.
- [ ] Mapować błędy do `createAppError` z `registryKey` i `meta`.
- [ ] Opisać przepływ, kontrakt i przykłady w lokalnym `README.md`.
- [ ] Zachować brak zależności od HTTP/UI wewnątrz modułu.
