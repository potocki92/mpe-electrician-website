## Data Tables / Subcomponents / Table

Renderery wysokiego poziomu dla widoku tabeli.

## Komponenty

- `TableHeader` – mapuje `DataColumn[]` na komórki `<th>`.
- `TableRowRenderer` – renderuje pojedynczy wiersz + panel rozwijany.
- `RecursiveDataCell` – renderuje komórkę (zwykłą lub z tabelą zagnieżdżoną).
- `TableNestedRenderer` – pomocniczy renderer dla kolekcji zagnieżdżonych.
- `index.ts` – eksport wszystkich powyższych.

## Cechy

- obsługa rekurencji,
- render functions (`column.render`),
- bezpośrednia współpraca z warstwą primitives.
