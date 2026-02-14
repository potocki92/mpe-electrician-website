## Data Table Molecules

High-level composable data presentation layer built on top of atomic table and list primitives.

This module provides a fully typed, recursive, and extensible data rendering system for both desktop (table-based) and mobile (list-based) layouts.

---

## Overview

The Data Table Molecules layer provides:
	•	Recursive nested table support
	•	Fully typed generic column definitions
	•	Custom cell rendering
	•	Responsive-ready architecture
	•	Separation of concerns (table vs list rendering)
	•	Design-system alignment

---

## Architecture

data-table/
  table/
  list/
  types.ts

---

## Table (Desktop)
	•	TableHeader
	•	TableRowRenderer
	•	TableNestedRenderer
	•	RecursiveDataCell

## List (Mobile)
	•	ListRowRenderer
	•	DataListItem

---

## Column Definition

```ts
interface DataColumn<T extends BaseRow> {
  key: keyof T & string;
  header: string;
  className?: string;
  render?: (row: T) => ReactNode;
  children?: DataColumn<BaseRow>[];
}
```

Supports unlimited recursive nesting.

---

## Example Usage

```tsx
const columns: DataColumn<User>[] = [
  {
    key: "name",
    header: "Name",
  },
  {
    key: "orders",
    header: "Orders",
    children: [
      {
        key: "id",
        header: "Order ID",
      },
      {
        key: "total",
        header: "Total",
      },
    ],
  },
];
```

---

## Design Principles
	•	Atomic Design compliant
	•	No business logic
	•	Pure rendering responsibility
	•	Strict TypeScript contracts
	•	Recursive-first architecture
	•	Mobile and desktop parity

---

## When to Use

Use this module when:
	•	You need dynamic table schemas
	•	You require nested relational data rendering
	•	You want full type safety
	•	You follow atomic design architecture
