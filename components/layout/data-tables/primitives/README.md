## Data Tables / Primitives

Warstwa niskopoziomowych, semantycznych elementów HTML dla tabeli i listy.
Primitives nie zawierają logiki biznesowej – tylko strukturę i bazowe style.

## Struktura

```text
primitives/
├─ types.ts           # re-eksport typów bazowych dla primitives
├─ table/             # semantyka tabeli (<table>, <thead>, <tbody>, <tr>, <td>)
├─ list/              # kontener listy mobilnej
└─ README.md
```

## Zasada

Subkomponenty i widoki powinny budować UI na primitives, aby utrzymać:
- spójność stylów,
- spójność dostępności,
- łatwość refaktoryzacji.
