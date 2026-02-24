## Moduł Step

Reużywalny, composable system do budowania interfejsów wieloetapowych (wizard / multi-step form) w warstwie `components/layout`.
Moduł dostarcza:
- **kontener stanu kroku** oparty o Context,
- **API składane** (`Step.Root`, `Step.Content`, `Step.Indicator`, `Step.Transition`, `Step.Button`),
- **gotowe elementy nawigacji i zaufania** dla formularzy konwersyjnych.

## Spis treści
- [Cel modułu](#cel-modułu)
- [Architektura i odpowiedzialności](#architektura-i-odpowiedzialności)
- [Struktura katalogu](#struktura-katalogu)
- [Publiczne API](#publiczne-api)
- [Szczegółowy opis plików (core)](#szczegółowy-opis-plików-core)
- [Przepływ danych i renderowania](#przepływ-danych-i-renderowania)
- [Integracja krok po kroku](#integracja-krok-po-kroku)
- [Dobre praktyki rozwoju](#dobre-praktyki-rozwoju)

## Cel modułu

`step` porządkuje logikę wieloetapowych ekranów tak, aby:
1. oddzielić **sterowanie krokami** od implementacji konkretnych pól formularza,
2. zapewnić jednolity UX (animacje przejść, spójna nawigacja, wskaźnik postępu),
3. umożliwić reużycie komponentów między formularzami i sekcjami layoutu.

## Architektura i odpowiedzialności

Moduł działa warstwowo:

1. **Root / Context (`step.tsx`)**
   - utrzymuje kontrakt kroku (`step`, `totalSteps`, `nextStep`, `prevStep`, `canProceed`),
   - wystawia kontekst do podkomponentów,
   - buduje API composable (`Step.*`).

2. **Core components (`step_*.tsx`)**
   - odpowiadają za UX: treść kroku, wskaźnik, animowane przejścia, nawigację i pasek zaufania.

3. **UI primitives (`ui/`)**
   - niskopoziomowe elementy wizualne (przyciski, segment postępu, chipy trust).

4. **Type contracts (`types/`)**
   - dedykowane interfejsy i typy, które stabilizują API modułu.

## Struktura katalogu

```text
step/
├─ README.md
├─ index.ts                          # publiczny entrypoint modułu
├─ step.tsx                          # StepRoot + composable API Step.*
├─ step_content.tsx                  # kontener treści aktywnego kroku
├─ step_indicator.tsx                # tekstowy licznik postępu
├─ step_transition.tsx               # animowane przejścia między krokami
├─ step_nav_buttons.tsx              # logika i UI przycisków Next/Prev/Submit
├─ step_trust_bar.tsx                # pasek komunikatów budujących zaufanie
├─ ui/
│  ├─ README.md
│  ├─ index.ts
│  ├─ step_button.tsx                # CTA z loading state
│  ├─ step_trust_item.tsx            # pojedynczy element trust bara
│  └─ progress_segment.tsx           # segment progress bara
└─ types/
   ├─ README.md
   ├─ index.ts
   ├─ step_context_type.ts
   ├─ step_root_props.ts
   ├─ step_navigation_types.ts
   └─ form_step_config.ts
```

## Publiczne API

- `Step` – kompozycyjny komponent główny z podslotami:
  - `Step.Indicator`
  - `Step.Transition`
  - `Step.Button`
  - `Step.Content`
- `StepRoot` – bazowy kontener z providerem kontekstu.
- `StepContent`, `StepIndicator`, `StepTransition`, `StepNavButtons`, `StepTrustBar` – eksporty bezpośrednie.
- `ui/*` i `types/*` – eksportowane przez `index.ts`.

## Szczegółowy opis plików (core)

### `index.ts`
**Rola:** agregator eksportów modułu.

**Co eksportuje:**
- `Step`, `StepRoot`,
- komponenty core (`StepContent`, `StepIndicator`, `StepNavButtons`, `StepTransition`, `StepTrustBar`),
- pełne `ui` i `types`.

### `step.tsx`
**Rola:** serce modułu – provider kontekstu + API composable.

**Główne elementy:**
- `StepRoot<E>()`
  - generyczny komponent z polimorficznym `as?: E`,
  - osadza `StepContext.Provider`,
  - przekazuje dane nawigacji (`step`, `totalSteps`, `nextStep`, `prevStep`, `canProceed`),
  - nakłada bazowy layout i klasy kontenera.
- `StepComponent` (typ)
  - rozszerza `StepRoot` o statyczne sloty (`Indicator`, `Transition`, `Button`, `Content`).
- `Step`
  - alias `StepRoot` z przypiętymi subkomponentami composable.

### `step_content.tsx`
**Rola:** opakowanie treści aktualnego kroku.

**Główne elementy:**
- `StepContentProps` – rozszerza `HTMLAttributes<HTMLElement>` o `children`.
- `StepContent()` – renderuje kontener z klasami wspierającymi płynny transition layoutu.

### `step_indicator.tsx`
**Rola:** tekstowy wskaźnik progressu (`Krok X z Y`).

**Główne elementy:**
- `StepIndicator()`
  - pobiera `step` i `totalSteps` z `useStepContext()`,
  - renderuje prosty status bieżącego etapu.

### `step_transition.tsx`
**Rola:** kontrola animacji wejścia/wyjścia treści kroku.

**Główne elementy:**
- `StepTransitionProps`
  - `stepKey` wymusza remount animowanej zawartości per krok,
  - `children`, `className`.
- `StepTransition()`
  - używa `AnimatePresence` i `motion.div`,
  - realizuje spring transition dla zmiany kroku.

### `step_nav_buttons.tsx`
**Rola:** logika i render przycisków nawigacji (`Wstecz`, `Dalej`, `Wyślij`).

**Główne elementy:**
- `StepNavButtons(props)`
  - steruje widocznością przycisku `prev` na podstawie `isFirstStep`,
  - dynamicznie zmienia szerokość CTA zależnie od obecności przycisku wstecz,
  - renderuje etykietę `labels.next` / `labels.submit`.
- `handleNext()` (wewnętrzna funkcja async)
  - waliduje pola aktualnego kroku (`triggerStepFields` + `form.trigger`),
  - przy ostatnim kroku uruchamia `form.handleSubmit(onNext)`,
  - w przeciwnym razie przechodzi do kolejnego kroku (`onNext`).

### `step_trust_bar.tsx`
**Rola:** pomocniczy pasek z mikrokomunikatami zaufania.

**Główne elementy:**
- `StepTrustBar()`
  - kompozycja 3 elementów `StepTrustItem` z ikonami,
  - wizualne separatory między punktami (na większych viewportach).

## Przepływ danych i renderowania

1. Komponent nadrzędny przechowuje stan kroku i przekazuje go do `StepRoot`.
2. `StepRoot` udostępnia stan przez `StepContext`.
3. `StepIndicator` oraz inne konsumenty czytają bieżący krok z kontekstu.
4. `StepTransition` animuje zmianę aktywnej treści na podstawie `stepKey`.
5. `StepNavButtons` waliduje pola kroku i wywołuje `onPrev` / `onNext` / submit.
6. `StepTrustBar` domyka UX komunikatami jakości/bezpieczeństwa.

## Integracja krok po kroku

```tsx
import { Step, StepNavButtons, StepTrustBar } from "@/components/layout/step";

<Step
  as="section"
  step={step}
  totalSteps={steps.length}
  nextStep={nextStep}
  prevStep={prevStep}
  canProceed
>
  <Step.Indicator />

  <Step.Transition stepKey={step}>
    <Step.Content>{steps[step].component()}</Step.Content>
  </Step.Transition>

  <StepNavButtons
    isFirstStep={step === 0}
    isLastStep={step === steps.length - 1}
    isSubmitting={isSubmitting}
    onPrev={prevStep}
    onNext={nextStep}
    labels={{ next: "Dalej", submit: "Wyślij" }}
    triggerStepFields={steps[step].fields}
    form={form}
  />

  <StepTrustBar />
</Step>
```

## Dobre praktyki rozwoju

- Utrzymuj nazewnictwo plików w `snake_case`.
- Dodawaj typy specyficzne dla modułu wyłącznie do `types/`.
- Komponenty o wysokiej reużywalności przenoś do `ui/`.
- Logikę walidacji i submitu utrzymuj blisko nawigacji (`step_nav_buttons.tsx`) lub wydzielaj do dedykowanego hooka, gdy rośnie złożoność.
