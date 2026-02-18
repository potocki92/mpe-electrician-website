import { ReactNode } from "react";

/**
 * Primitive values that can be rendered inside table cells.
 */
export type DataPrimitive = string | number | boolean | null | undefined;

/**
 * Base interface required for all row objects.
 * Every data row must contain a unique identifier.
 */
export interface BaseDataRow {
  id: string | number;
}

/**
 * Base props containing children.
 */
export interface WithChildren {
  children: ReactNode;
}

/**
 * Props for DataCell component.
 */
export interface DataCellProps extends WithChildren {
  className?: string;
}

/**
 * Props for DataHeaderCell component.
 */
export interface DataHeaderCellProps extends WithChildren {}

/**
 * Props for DataTableShell component.
 */
export interface DataTableShellProps extends WithChildren {
  className?: string;
}

/**
 * Props for DataTableElement component.
 */
export interface DataTableElementProps extends WithChildren {}

/**
 * Props for DataTableBody component.
 */
export interface DataTableBodyProps extends WithChildren {}

/**
 * Props for DataTableHeadRow component.
 */
export interface DataTableHeadRowProps extends WithChildren {}

/**
 * Props for DataTableRow component.
 */
export interface DataTableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  children: ReactNode;
}

/**
 * Props for DataListContainer component.
 */
export interface DataListContainerProps extends WithChildren {}

/**
 * Props for DataListLabel component.
 */
export interface DataListLabelProps extends WithChildren {}

/**
 * Props for DataListValue component.
 */
export interface DataListValueProps extends WithChildren {}

/**
 * Props for DataTableHead component.
 */
export interface DataTableHeadProps extends WithChildren {}
