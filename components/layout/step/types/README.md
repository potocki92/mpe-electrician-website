## Step / Types

Centralne kontrakty TypeScript dla modułu `Step`.
Folder definiuje model danych dla kontekstu kroku, propsów komponentów nawigacji oraz konfiguracji kroków formularza.

## Spis treści
- [Cel folderu](#cel-folderu)
- [Zakres odpowiedzialności](#zakres-odpowiedzialności)
- [Struktura plików](#struktura-plików)
- [Szczegółowy opis kontraktów](#szczegółowy-opis-kontraktów)
- [Zależności domenowe](#zależności-domenowe)
- [Wskazówki rozwoju](#wskazówki-rozwoju)

## Cel folderu

Wydzielenie typów do `types/` zapewnia:
- jedno źródło prawdy dla API modułu,
- lepszą czytelność komponentów runtime,
- bezpieczniejsze refaktoryzacje dzięki ścisłej kontroli kontraktów.

## Zakres odpowiedzialności

Folder obejmuje 4 obszary:
1. **Context contract** – typ danych udostępnianych przez `StepContext`.
2. **Root props** – typy komponentu `StepRoot` i jego wariantu polymorphic.
3. **Navigation props** – kontrakt dla `StepNavButtons` i etykiet CTA.
4. **Step config** – opis konfiguracji pojedynczego kroku formularza (UI + fields + komponent).

## Struktura plików

```text
types/
├─ README.md
├─ index.ts
├─ step_context_type.ts
├─ step_root_props.ts
├─ step_navigation_types.ts
└─ form_step_config.ts
```

## Szczegółowy opis kontraktów

### `index.ts`
**Rola:** publiczny barrel eksportów typów.

**Eksportowane kontrakty:**
- `StepRootProps`
- `StepNavButtonsProps`, `StepNavLabels`
- `StepContextType`
- `StepConfig`, `StepUi`

### `step_context_type.ts`
**Rola:** kontrakt stanu i akcji kontekstu kroku.

**`StepContextType` zawiera:**
- stan: `step`, `totalSteps`,
- akcje: `nextStep()`, `prevStep()`,
- rozszerzenia opcjonalne: `canProceed`, `isLastStep`, `resetSteps()`.

Ten interfejs jest podstawą dla hooków/komponentów odczytujących globalny stan wizarda.

### `step_root_props.ts`
**Rola:** wspólne propsy bazowego kontenera modułu.

**`StepRootProps<E>`:**
- wspiera polymorphic API przez `as?: E`,
- definiuje dane sterujące nawigacją (`step`, `totalSteps`, `nextStep`, `prevStep`),
- zawiera opcjonalne pola rozszerzające (`resetSteps`, `isLastStep`, `currentStepConfig`, `canProceed`),
- dziedziczy natywne propsy elementu `E` przez `ComponentPropsWithoutRef<E>` (z pominięciem `as` i `children`).

### `step_navigation_types.ts`
**Rola:** kontrakt warstwy nawigacji kroków.

**`StepNavLabels`:**
- `next`
- `submit`

**`StepNavButtonsProps`:**
- kontrola pozycji procesu (`isFirstStep`, `isLastStep`),
- stan wysyłki (`isSubmitting`),
- callbacki (`onPrev`, `onNext`),
- etykiety CTA (`labels`),
- lista pól do walidacji (`triggerStepFields`),
- integracja z `react-hook-form` (`form`).

### `form_step_config.ts`
**Rola:** model konfiguracji pojedynczego kroku formularza.

**`StepUi`:**
- `title`, `subtitle`,
- opcjonalnie `nextLabel`, `submitLabel`.

**`StepConfig`:**
- `step` – indeks/identyfikator kroku,
- `fields` – klucze pól walidowanych na danym etapie,
- `component` – fabryka widoku kroku,
- `ui` – metadane tekstowe i CTA dla warstwy prezentacji/analytics.

## Zależności domenowe

Część kontraktów (`StepNavButtonsProps`, `StepConfig`) jest świadomie powiązana z `ContactFormData`.
Jeżeli moduł ma obsługiwać wiele domen formularzy, warto rozważyć:
- generyki domenowe (`TFormValues`),
- adaptery mapujące typy domenowe do kontraktów `Step`.

## Wskazówki rozwoju

- Każdy nowy typ eksportowalny dodawaj do `index.ts`.
- Unikaj mieszania typów UI i runtime logic w jednym interfejsie, jeśli zakres odpowiedzialności rośnie.
- Przy zmianie kontraktów nawigacji aktualizuj jednocześnie dokumentację `step/README.md`, aby API i docs pozostały zsynchronizowane.
