## Data Tables / Subcomponents

Warstwa pośrednia między primitives a gotowymi widokami.
Subkomponenty implementują logikę renderowania danych, ale bez odpowiedzialności za wybór widoku (desktop/mobile).

## Struktura

```text
subcomponents/
├─ types.ts
├─ table/
│  ├─ table-header.tsx
│  ├─ table-row-renderer.tsx
│  ├─ recursive-data-cell.tsx
│  ├─ table-nested-renderer.tsx
│  └─ index.ts
├─ list/
│  ├─ data-list-header.tsx
│  ├─ data-list-row.tsx
│  └─ index.ts
└─ README.md
```

## Odpowiedzialność

- `table/*` – render tabel desktopowych, w tym kolumn zagnieżdżonych.
- `list/*` – render mobilnych kart/wierszy z możliwością expand.
