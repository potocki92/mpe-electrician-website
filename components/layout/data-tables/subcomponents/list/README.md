## Data Tables / Subcomponents / List

Elementy renderujące mobilny wariant listowy.

## Komponenty

- `DataListHeader` – etykiety kolumn dla widoku mobilnego.
- `DataListRow` – pojedynczy element listy (main/secondary/action + expand).
- `index.ts` – eksport modułu listowego.

## Zależności

`DataListRow` korzysta z `DataListContext`, dzięki czemu widok `DataList` może centralnie zarządzać stanem rozwijania.
