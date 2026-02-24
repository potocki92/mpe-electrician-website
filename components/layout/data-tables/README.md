## Moduł Data Tables

Profesjonalny, generyczny i wielowidokowy system prezentacji danych dla `components/layout`.
Moduł łączy semantyczną tabelę desktopową, listę mobilną oraz automatyczne przełączanie responsive w jednym API.

## Spis treści
- [Cel modułu](#cel-modułu)
- [Architektura](#architektura)
- [Struktura katalogów](#struktura-katalogów)
- [Przepływ renderowania](#przepływ-renderowania)
- [Komponenty publiczne](#komponenty-publiczne)
- [Jak złożyć Data Table krok po kroku](#jak-złożyć-data-table-krok-po-kroku)
- [Wzorzec kolumn](#wzorzec-kolumn)
- [Rozszerzalność](#rozszerzalność)

## Cel modułu

`data-tables` dostarcza jeden spójny kontrakt do renderowania kolekcji rekordów:
- jako **tabela** (`DataTable`) na większych viewportach,
- jako **lista** (`DataList`) na mobile,
- jako **smart wrapper** (`ResponsiveDataGrid`) automatycznie wybierający odpowiedni widok.

Całość jest oparta o TypeScript generyki (`T extends BaseDataRow`), dzięki czemu komponenty pozostają bezpieczne typowo i łatwe do reużycia.

## Architektura

Moduł jest rozbity warstwowo:

1. **views/** – warstwa „wejściowa” dla ekranu (Desktop / Mobile / Responsive).
2. **subcomponents/** – renderery domenowe (wiersz, nagłówek, rekurencja komórek).
3. **primitives/** – niskopoziomowe elementy semantyczne (`table`, `thead`, `tbody`, `tr`, `td`).
4. **types/** – kontrakty modelu danych i API komponentów.
5. **utils/** – hooki i helpery transformujące/koordynujące dane.
6. **composable/** – alternatywne API składane (`DataTable.Root`, `DataTable.Head`, itd.).

## Struktura katalogów

```text
data-tables/
├─ README.md
├─ index.ts                            # publiczny eksport: DataTable, DataList, ResponsiveDataGrid
├─ composable/                         # alternatywne API kompozycyjne
│  ├─ index.ts
│  ├─ table-data-root.tsx
│  ├─ table-data.tsx
│  ├─ table-header.tsx
│  ├─ table-data-body.tsx
│  ├─ table-data-controller.tsx
│  ├─ table-row.tsx
│  ├─ table-empty-state.tsx
│  └─ README.md
├─ primitives/                         # najniższy poziom renderowania
│  ├─ types.ts
│  ├─ README.md
│  ├─ table/
│  │  ├─ data-table-shell.tsx
│  │  ├─ data-table-element.tsx
│  │  ├─ data-table-head.tsx
│  │  ├─ data-table-head-row.tsx
│  │  ├─ data-header-cell.tsx
│  │  ├─ data-table-body.tsx
│  │  ├─ data-table-row.tsx
│  │  ├─ data-cell.tsx
│  │  ├─ index.ts
│  │  └─ README.md
│  └─ list/
│     ├─ data-list-container.tsx
│     ├─ index.ts
│     └─ README.md
├─ subcomponents/                      # wyższy poziom kompozycji
│  ├─ types.ts
│  ├─ README.md
│  ├─ table/
│  │  ├─ table-header.tsx
│  │  ├─ table-row-renderer.tsx
│  │  ├─ recursive-data-cell.tsx
│  │  ├─ table-nested-renderer.tsx
│  │  ├─ index.ts
│  │  └─ README.md
│  └─ list/
│     ├─ data-list-header.tsx
│     ├─ data-list-row.tsx
│     ├─ index.ts
│     └─ README.md
├─ views/                              # gotowe entrypointy UI
│  ├─ README.md
│  ├─ table/data-table.tsx
│  ├─ list/data-list.tsx
│  ├─ responsive/responsive-data-grid.tsx
│  ├─ table/README.md
│  ├─ list/README.md
│  └─ responsive/README.md
├─ types/
│  ├─ base-types.ts
│  ├─ columns-types.ts
│  ├─ grid-types.ts
│  ├─ renderers-types.ts
│  └─ README.md
└─ utils/
   ├─ generate-columns-from-data.ts
   ├─ use-data-list.ts
   ├─ data-list-context.tsx
   └─ README.md
```

## Przepływ renderowania

1. Widok (`DataTable`, `DataList` lub `ResponsiveDataGrid`) przyjmuje `data` oraz opcjonalnie `columns`.
2. Jeśli `columns` nie podano, moduł generuje je przez `generateColumnsFromData()`.
3. Warstwa `subcomponents` mapuje rekordy na wiersze i komórki.
4. Warstwa `primitives` odpowiada za semantyczny HTML + bazowe style.
5. Dla listy mobilnej logika rozwijania i doboru kolumn działa przez `useDataList()` oraz `DataListContext`.

## Komponenty publiczne

### `DataTable`
- Desktopowy widok tabelaryczny.
- Obsługuje kliknięcia wierszy, rozwijane panele (`renderSubComponent`) i rekurencję kolumn.

### `DataList`
- Mobilny widok listy kart/wierszy.
- Automatycznie mapuje kolumny na `main`, `secondary`, `action`.

### `ResponsiveDataGrid`
- Router widoku sterowany break-pointem.
- Przełącza `DataTable` ↔ `DataList` na podstawie media query.

## Jak złożyć Data Table krok po kroku

```tsx
import { DataTable } from "@/components/layout/data-tables";

interface ServiceRow {
  id: string;
  name: string;
  category: string;
  price: string;
}

const rows: ServiceRow[] = [
  { id: "1", name: "Montaż", category: "Instalacja", price: "od 300 zł" },
];

const columns = [
  { key: "name", header: "Usługa" },
  { key: "category", header: "Kategoria" },
  { key: "price", header: "Cena", meta: { mobile: { variant: "secondary" } } },
] as const;

export function ServicesTable() {
  return (
    <DataTable
      data={rows}
      columns={columns as any}
      renderSubComponent={(row) => <div className="p-4">Szczegóły: {row.name}</div>}
    />
  );
}
```

## Wzorzec kolumn

`DataColumn<T>` obsługuje:
- `key` – mapowanie na pole rekordu,
- `header` – etykietę nagłówka,
- `render` – niestandardowe renderowanie komórki,
- `children` – kolumny zagnieżdżone (rekurencja),
- `meta.mobile.variant` – mapowanie na warianty listy mobilnej.

## Rozszerzalność

Rekomendowane kierunki rozwoju:
- sortowanie i filtrowanie jako osobna warstwa `features/`,
- paginacja i lazy loading,
- server-driven columns,
- dedykowane adaptery pod różne domeny (`offers`, `orders`, `leads`).
