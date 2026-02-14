# Data Table Atoms

Atomic, fully composable table and list primitives for responsive data presentation in React applications.

---

## Overview

This module provides low-level atomic components used to construct:

- Desktop table layouts (`<table>` based)
- Mobile list layouts (`div` based alternative representation)

All components follow strict single-responsibility principles and are designed to be:

- Highly composable
- Easily extendable
- Fully typed
- Design-system friendly

---

## Folder Structure

data-table/
table/
list/
types.ts

---

## Desktop Table Components

| Component          | Description        |
| ------------------ | ------------------ |
| `DataTableShell`   | Scrollable wrapper |
| `DataTableElement` | Root `<table>`     |
| `DataTableHeadRow` | Header `<tr>`      |
| `DataHeaderCell`   | Header `<th>`      |
| `DataTableBody`    | `<tbody>`          |
| `DataTableRow`     | Row `<tr>`         |
| `DataCell`         | Data `<td>`        |

### Example Usage

```tsx
<DataTableShell>
  <DataTableElement>
    <thead>
      <DataTableHeadRow>
        <DataHeaderCell>Name</DataHeaderCell>
        <DataHeaderCell>Email</DataHeaderCell>
      </DataTableHeadRow>
    </thead>
    <DataTableBody>
      <DataTableRow>
        <DataCell>John Doe</DataCell>
        <DataCell>john@example.com</DataCell>
      </DataTableRow>
    </DataTableBody>
  </DataTableElement>
</DataTableShell>
```

## Mobile List Components

| Component         | Description           |
| ----------------- | --------------------- |
| DataListContainer | Vertical list wrapper |
| DataListLabel     | Field label           |
| DataListValue     | Field value           |

### Example Usage

```tsx
<DataListContainer>
  <div>
    <DataListLabel>Name</DataListLabel>
    <DataListValue>John Doe</DataListValue>
  </div>
</DataListContainer>
```

## Design Principles

• Atomic Design
• Strict typing via types.ts
• No business logic
• Pure presentation layer
• Fully responsive-ready
