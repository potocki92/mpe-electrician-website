import { ReactNode } from "react";

/**
 * Primitive values that can be rendered inside table cells.
 */
export type DataPrimitive = string | number | boolean | null | undefined;

/**
 * Base interface required for all row objects.
 */
export interface BaseDataRow {
  id: string | number;
}

/**
 * Props for DataCell component.
 */
export interface DataCellProps {
  children: ReactNode;
}

/**
 * Props for DataHeaderCell component.
 */
export interface DataHeaderCellProps {
  children: ReactNode;
}

/**
 * Props for DataTableShell component.
 */
export interface DataTableShellProps {
  children: ReactNode;
}

/**
* Props for DataTableElement component. 
*/
export interface DataTableElementProps {
  children: ReactNode;
}
