## Data Tables / Primitives / Table

Zestaw atomowych elementów tabeli desktopowej.

## Pliki i odpowiedzialności

- `data-table-shell.tsx` – zewnętrzny wrapper (scroll/ramka).
- `data-table-element.tsx` – właściwy element `<table>`.
- `data-table-head.tsx` – wrapper `<thead>`.
- `data-table-head-row.tsx` – wrapper `<tr>` dla nagłówka.
- `data-header-cell.tsx` – komórka nagłówka `<th>`.
- `data-table-body.tsx` – wrapper `<tbody>`.
- `data-table-row.tsx` – uniwersalny wiersz `<tr>`.
- `data-cell.tsx` – komórka danych `<td>`.
- `index.ts` – barrel exports.

## Kontrakt

Każdy komponent przyjmuje `children` + opcjonalny `className` (zależnie od typu),
a semantyka HTML pozostaje nienaruszona.
