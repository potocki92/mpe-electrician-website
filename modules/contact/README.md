# `modules/contact` — profesjonalny workflow obsługi formularza kontaktowego

Moduł `modules/contact` implementuje pełny scenariusz biznesowy dla formularza kontaktowego: od walidacji wejścia, przez reguły antyspamowe i mapowanie do modelu domenowego, po zapis leada i asynchroniczne zdarzenia analityczne.

## Spis treści
- [Zakres i odpowiedzialność](#zakres-i-odpowiedzialność)
- [Struktura katalogu](#struktura-katalogu)
- [Pliki i funkcje](#pliki-i-funkcje)
  - [`contact.orchestrator.ts`](#contactorchestratorts)
  - [`contact.validation.ts`](#contactvalidationts)
  - [`contact.usecase.ts`](#contactusecasets)
  - [`contact.mapper.ts`](#contactmapperts)
- [Przepływ end-to-end](#przepływ-end-to-end)
- [Kontrakty danych](#kontrakty-danych)
- [Reguły biznesowe](#reguły-biznesowe)
- [Obsługa błędów](#obsługa-błędów)
- [Przykłady użycia](#przykłady-użycia)
- [Dobre praktyki utrzymaniowe](#dobre-praktyki-utrzymaniowe)

## Zakres i odpowiedzialność

`modules/contact` odpowiada za:
- walidację payloadu formularza,
- wymuszenie obecności `sessionId`,
- kontrolę duplikatów i rate-limit,
- opcjonalny upload załącznika,
- mapowanie danych formularza do `LeadInsert`,
- zapis rekordu w bazie,
- nieblokujące śledzenie analytics (`waitUntil`).

## Struktura katalogu

```txt
modules/contact/
├─ contact.orchestrator.ts  # punkt wejścia modułu
├─ contact.validation.ts    # walidacja schematu
├─ contact.usecase.ts       # główna logika biznesowa
├─ contact.mapper.ts        # mapowanie do modelu DB
└─ README.md
```

## Pliki i funkcje

### `contact.orchestrator.ts`
Plik: [`modules/contact/contact.orchestrator.ts`](./contact.orchestrator.ts)

#### `contactOrchestrator(payload, sessionId)`
- **Rola:** przyjmuje surowy payload, wymusza `sessionId`, uruchamia walidację i przekazuje dane do use case.
- **Wejście:** `payload: unknown`, `sessionId: string`.
- **Wyjście:** `{ success: true, contactId }`.
- **Błędy:** rzuca błąd gdy brak `sessionId`; propaguje błędy walidacji/use case.

---

### `contact.validation.ts`
Plik: [`modules/contact/contact.validation.ts`](./contact.validation.ts)

#### `validateContact(input)`
- **Rola:** waliduje dane przez `ContactFormSchema.safeParse`.
- **Wejście:** `input: unknown`.
- **Wyjście:** `ContactFormValues`.
- **Błędy:** `INVALID_INPUT` z detalami `result.error.format()` w `meta.details`.

---

### `contact.usecase.ts`
Plik: [`modules/contact/contact.usecase.ts`](./contact.usecase.ts)

#### `handleContactForm(payload)`
- **Rola:** realizuje cały workflow biznesowy po walidacji.
- **Etapy:**
  1. sprawdzenie duplikatu po `sessionId` (`hasLeadBySessionId`),
  2. kontrola limitu (`checkFormRateLimit`),
  3. opcjonalny upload załącznika,
  4. mapowanie danych do `LeadInsert`,
  5. zapis leada (`createLead`),
  6. asynchroniczny analytics event (`trackServerEvent`).
- **Wyjście:** `{ lead: savedLead }`.
- **Błędy:** `CONFLICT`, `RATE_LIMIT`, `DATABASE_ERROR`.

---

### `contact.mapper.ts`
Plik: [`modules/contact/contact.mapper.ts`](./contact.mapper.ts)

#### `mapContactToLeadInsert({ formData, sessionId, attachmentUrl })`
- **Rola:** zamienia zwalidowany formularz na model zapisu `LeadInsert`.
- **Transformacje:**
  - `clientType -> client_type`,
  - `services -> service_type`,
  - `packageId -> package`,
  - `message -> null` gdy puste,
  - automatyczne `created_at` i `status: "new"`.

#### `mapTimelineToPreferredDate(timeline)` *(funkcja lokalna)*
- **Rola:** mapuje `timeline` na datę ISO.
- **Mapowanie:**
  - `asap` → teraz,
  - `this_month` → +1 miesiąc,
  - `flexible` → +14 dni,
  - brak wartości → teraz.

## Przepływ end-to-end

```txt
API / Server Action
      ↓
contactOrchestrator(payload, sessionId)
      ↓
validateContact(payload)
      ↓
handleContactForm(validated + sessionId)
  ├─ hasLeadBySessionId(sessionId)
  ├─ checkFormRateLimit(sessionId)
  ├─ uploadAttachment(file?)
  ├─ mapContactToLeadInsert(...)
  ├─ createLead(leadInsert)
  └─ waitUntil(trackServerEvent("CONTACT_FORM_SENT"))
      ↓
{ success: true, contactId }
```

## Kontrakty danych

### Wejście modułu (orchestrator)
```ts
type ContactOrchestratorInput = ContactFormValues & { sessionId: string };
```

### Wyjście modułu
```ts
{
  success: true;
  contactId: string;
}
```

### Kontrakt use case
```ts
handleContactForm(payload: ContactUseCaseInput): Promise<{ lead: unknown }>;
```

## Reguły biznesowe

1. **Anti-duplicate:** jedna sesja nie może utworzyć wielu leadów.
2. **Rate limiting:** ochrona przed masowym spamem.
3. **Attachment safety:** upload tylko dla `attachments instanceof File`.
4. **Non-blocking analytics:** tracking nie blokuje odpowiedzi użytkownika.

## Obsługa błędów

- `INVALID_INPUT` — payload niezgodny ze schematem.
- `CONFLICT` — istnieje już lead dla `sessionId`.
- `RATE_LIMIT` — przekroczono limit formularza.
- `DATABASE_ERROR` — błąd uploadu lub zapisu.

Każdy błąd zawiera `meta`, co ułatwia diagnostykę i logowanie.

## Przykłady użycia

### Minimalna integracja
```ts
import { contactOrchestrator } from "@/modules/contact/contact.orchestrator";

const result = await contactOrchestrator(payload, sessionId);
// => { success: true, contactId: "..." }
```

### Użycie samego use case (np. testy/integracje)
```ts
import { handleContactForm } from "@/modules/contact/contact.usecase";

const result = await handleContactForm({
  ...validatedFormData,
  sessionId,
});
```

## Dobre praktyki utrzymaniowe

- Aktualizuj walidację i mapper **zawsze razem** przy zmianie pól formularza.
- Trzymaj logikę HTTP (statusy, odpowiedzi) poza `modules/contact`.
- Dodawaj nowe reguły biznesowe do `contact.usecase.ts`, nie do orchestratora.
- Rozszerzaj `README` po każdej zmianie kontraktu wejścia/wyjścia.
