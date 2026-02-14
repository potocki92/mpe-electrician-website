# Data Grid Organisms

High-level data presentation components built on top of atomic and molecular primitives.

This module provides fully responsive data rendering solutions
that support both desktop and mobile layouts.

---

## Components

### DataTable

Desktop-oriented table layout using semantic HTML `<table>`.

### DataList

Mobile-friendly stacked list representation.

### ResponsiveDataGrid

Automatically switches between `DataTable` and `DataList`
based on breakpoint.

---

## Folder Structure

data-display/
table/
list/
responsive/
types.ts
index.ts

---

## Design Principles

- Separation of concerns
- Atomic design methodology
- Fully typed generics
- Extensible column configuration
- Responsive-first architecture

---

## Example

```tsx
<ResponsiveDataGrid
  data={users}
  columns={[
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
  ]}
/>
```

---

## Extensibility

This organism is designed to support:
	•	Sorting
	•	Pagination
	•	Row selection
	•	Virtualization
	•	Custom cell rendering

Future features should be implemented without modifying atomic components.

