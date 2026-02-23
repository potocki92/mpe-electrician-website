# hooks/service

Hooki domenowe usług (oferta): pobranie danych i logika selekcji usług.

## Pliki

- `useServices.ts` – pobiera usługi i zwraca prefiltry (`packages`, `singles`).
- `useServiceSelection.ts` – selekcja usług z regułami ekskluzywności typów.

## Reguły biznesowe

- `PACKAGE` i `COMPLEX` są ekskluzywne.
- `SINGLE` można łączyć z innymi `SINGLE`.
