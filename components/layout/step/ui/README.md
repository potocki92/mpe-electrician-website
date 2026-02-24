## Step / UI

Warstwa niskopoziomowych komponentów wizualnych używanych przez moduł `Step`.
Folder zawiera elementy, które można wielokrotnie wykorzystywać w różnych konfiguracjach wizarda/formularza.

## Spis treści
- [Cel folderu](#cel-folderu)
- [Architektura UI](#architektura-ui)
- [Struktura plików](#struktura-plików)
- [Szczegółowy opis plików](#szczegółowy-opis-plików)
- [Zasady rozszerzania](#zasady-rozszerzania)

## Cel folderu

`ui/` izoluje małe, czysto prezentacyjne elementy od logiki nawigacji kroków.
Dzięki temu:
- warstwa core (`step_*.tsx`) pozostaje czytelna,
- stylowanie i animacje można rozwijać niezależnie,
- komponenty są łatwe do testowania i ponownego użycia.

## Architektura UI

- **`StepButton`** – CTA z obsługą loading state i animacji layoutu.
- **`StepTrustItem`** – pojedynczy chip informacyjny (ikona + etykieta).
- **`ProgressSegment`** – minimalny segment paska postępu (aktywny/nieaktywny).
- **`index.ts`** – centralny eksport, by importy były stabilne (`@/components/layout/step/ui`).

## Struktura plików

```text
ui/
├─ README.md
├─ index.ts
├─ step_button.tsx
├─ step_trust_item.tsx
└─ progress_segment.tsx
```

## Szczegółowy opis plików

### `index.ts`
**Rola:** barrel export komponentów UI.

**Eksporty:**
- `ProgressSegment`
- `StepButton`
- `StepTrustItem`

### `step_button.tsx`
**Rola:** ujednolicony przycisk akcji kroku.

**Najważniejsze elementy:**
- `StepButtonProps`
  - dziedziczy propsy z bazowego `Button`,
  - dodaje `isLoading?: boolean`.
- `StepButton()`
  - renderuje wrapper `motion.div` dla płynnych zmian layoutu,
  - blokuje interakcję, gdy `isLoading` lub `disabled`,
  - pokazuje spinner (`Loader2`) i tekst „Przetwarzanie...” w stanie ładowania,
  - przepuszcza pozostałe propsy do systemowego `Button`.

### `step_trust_item.tsx`
**Rola:** atom informacji zaufania.

**Najważniejsze elementy:**
- `TrustItemProps`
  - `icon: LucideIcon`
  - `label: string`
  - `iconColor: string`
- `StepTrustItem()`
  - renderuje ikonę i etykietę w kompaktowym układzie,
  - utrzymuje subtelną prezentację (`opacity-40`) dopasowaną do pomocniczego charakteru informacji.

### `progress_segment.tsx`
**Rola:** wizualny fragment progress bara.

**Najważniejsze elementy:**
- `ProgressSegmentProps`
  - `isActive: boolean`
- `ProgressSegment()`
  - zmienia kolor segmentu zależnie od stanu aktywności,
  - posiada łagodny transition kolorów (`duration-300`).

## Zasady rozszerzania

- Komponenty w `ui/` powinny być **bez logiki domenowej** (np. bez walidacji formularza).
- Jeśli komponent przyjmuje wiele wariantów, preferuj jawne propsy (`variant`, `size`) zamiast „magicznych” klas.
- Każdy nowy komponent dodawaj do `index.ts`, by utrzymać spójny punkt importu.
- Jeżeli komponent zaczyna zarządzać stanem procesu (np. nawigacji), przenieś go do warstwy core modułu `step/`.
