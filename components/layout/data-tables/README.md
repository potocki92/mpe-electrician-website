# Data Tables (Layout)

Zunifikowany moduł tabel i list danych w `components/layout/data-tables`.

## Struktura

- `composable/` – prosty, composable API (`DataTable.Table`, `DataTable.Head`, `DataTable.Body`, `DataTable.Rows`).
- `primitives/` – najniższy poziom elementów renderujących (table/list).
- `subcomponents/` – złożone renderery i helpery UI dla tabel/list.
- `views/` – gotowe widoki: `DataTable`, `DataList`, `ResponsiveDataGrid`.
- `types/` – kontrakty typów współdzielone przez cały moduł.
- `index.ts` – publiczny eksport widoków.

## Założenia

- Brak podziału atomic design (`atoms/molecules/organisms`) w tym obszarze.
- Nazewnictwo i umiejscowienie zgodne z `components/layout/*`.
- Możliwość dalszego wydzielenia np. `features/` (sortowanie, paginacja), `hooks/`, `adapters/`.
