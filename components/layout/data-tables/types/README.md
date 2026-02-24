## Data Tables / Types

Centralna definicja kontraktów TypeScript dla całego modułu.

## Pliki

- `base-types.ts` – typy bazowe (`BaseDataRow`, propsy primitives, helper typy children).
- `columns-types.ts` – definicja `DataColumn<T>`.
- `grid-types.ts` – propsy widoków (`DataTable`, `DataList`, `ResponsiveDataGrid`).
- `renderers-types.ts` – kontrakty rendererów wierszy/komórek.

## Dlaczego osobny folder

Wydzielenie typów upraszcza reużycie i ogranicza ryzyko cyklicznych importów.
