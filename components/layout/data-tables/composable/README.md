## Data Tables / Composable API

Folder zawiera alternatywne API składane dla tabeli danych.
Pozwala budować tabelę ręcznie z segmentów (`Root`, `Table`, `Head`, `Body`, `Rows`).

## Struktura

```text
composable/
├─ index.ts                    # agreguje API: DataTable.Root + sloty
├─ table-data-root.tsx         # kontener przewijania i oprawa wizualna
├─ table-data.tsx              # semantyczny element <table>
├─ table-header.tsx            # nagłówek z definicji kolumn
├─ table-data-body.tsx         # wrapper <tbody>
├─ table-data-controller.tsx   # mapowanie rekordów na wiersze + expand
├─ table-row.tsx               # pojedynczy wiersz i panel rozwijany
└─ table-empty-state.tsx       # fallback braku danych
```

## API

- `DataTable` (root): kontener stylu i scrolla.
- `DataTable.Table`: element `<table>`.
- `DataTable.Head`: render nagłówka.
- `DataTable.Body`: sekcja `<tbody>`.
- `DataTable.Rows`: kontroler mapowania danych i stanów.

## Kiedy używać

- Gdy potrzebujesz precyzyjnie kontrolować kolejność i układ sekcji tabeli.
- Gdy gotowy `views/table/DataTable` jest zbyt opiniotwórczy dla danego widoku.
