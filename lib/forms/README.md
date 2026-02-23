## Warstwa Forms
Warstwa `lib/forms` odpowiada za logikę formularzy wieloetapowych: generowanie i selekcję schematów walidacji oraz warunkowe renderowanie pól na podstawie danych użytkownika.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Architektura](#architektura)
- [Moduły](#moduły)
  - [step-schema.ts](#step-schemats)
  - [pick-step-schema.ts](#pick-step-schemats)
  - [conditional-render.ts](#conditional-renderts)
- [Obsługa błędów i niezawodność](#obsługa-błędów-i-niezawodność)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd
Ta warstwa została zaprojektowana jako lekka, deterministyczna i łatwa do testowania. Jej zadaniem jest odseparowanie logiki walidacyjnej od komponentów UI, tak aby interfejs pozostawał prosty, a reguły biznesowe były utrzymywane centralnie.

Najważniejsze cele projektowe:
- spójna walidacja niezależnie od widoku,
- bezpieczne typowanie schematów Zod,
- przewidywalne warunki widoczności pól,
- łatwa rozbudowa o kolejne kroki formularza.

## Struktura
```txt
forms/
├─ conditional-render.ts   # Reguły widoczności pól zależne od wartości formularza
├─ pick-step-schema.ts     # Wybór podzbioru pól z istniejącego schematu Zod
└─ step-schema.ts          # Budowanie schematu kroku na bazie konfiguracji
```

## Architektura
Przepływ danych w warstwie `forms` przebiega sekwencyjnie:

```txt
Konfiguracja kroku (fields)
          ↓
getStepSchema()                 [step-schema.ts]
          ↓
pickStepSchema() (opcjonalnie)  [pick-step-schema.ts]
          ↓
Walidacja danych formularza
          ↓
shouldRenderField()             [conditional-render.ts]
          ↓
UI renderuje tylko właściwe pola
```

## Moduły
### step-schema.ts
- **Opis**: Buduje schemat Zod dla pojedynczego kroku formularza na podstawie konfiguracji pól.
- **Odpowiedzialność**: Deleguje mapowanie pól do `buildZodSchema`, zapewniając jednolite wejście do walidacji.
- **Dlaczego to ważne**: Pozwala utrzymywać konfigurację formularza i walidację w jednym modelu danych.

### pick-step-schema.ts
- **Opis**: Zwraca podzbiór pól z istniejącego schematu Zod z zachowaniem inferencji typów.
- **Odpowiedzialność**: Buduje maskę pól i przekazuje ją do natywnego `schema.pick`.
- **Dlaczego to ważne**: Umożliwia tworzenie wersji schematu dla konkretnych etapów bez duplikowania definicji.

### conditional-render.ts
- **Opis**: Ocenia reguły zależności pola (`dependsOn`) i decyduje, czy pole powinno zostać wyrenderowane.
- **Odpowiedzialność**: Obsługuje operatory logiczne (`equals`, `notEquals`, `includes`, `exists`) i zwraca wynik deterministyczny.
- **Dlaczego to ważne**: Utrzymuje logikę dynamicznego formularza poza komponentami, zmniejszając ich złożoność.

## Obsługa błędów i niezawodność
- **Bezpieczeństwo domyślne**: Brak zdefiniowanych zależności `dependsOn` oznacza renderowanie pola (`true`).
- **Odporność na niepełne dane**: Funkcje operują na `Partial<ContactFormData>`, co wspiera formularz w trakcie wpisywania.
- **Brak skutków ubocznych**: Moduły nie mutują wejścia i nie zależą od środowiska wykonania (np. DOM).

## Dobre praktyki
1. **Rozwijaj model przez konfigurację**: Dodając nowy krok, najpierw aktualizuj konfigurację pól i reguły.
2. **Unikaj logiki renderowania w komponentach**: W komponentach wywołuj jedynie `shouldRenderField`.
3. **Utrzymuj spójność typów**: Nie omijaj helperów Zod; korzystaj z `getStepSchema` i `pickStepSchema`.
4. **Testuj operatory zależności**: Każdy nowy operator warunku powinien mieć osobny test jednostkowy.
