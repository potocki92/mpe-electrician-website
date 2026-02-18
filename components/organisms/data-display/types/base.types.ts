import { ReactNode } from "react";

/**
 * Absolutna podstawa dla każdego wiersza danych.
 */
export interface BaseDataRow {
  id: string | number;
  [key: string]: any; // Pozwala na indeksowanie dynamiczne
}

export type DataPrimitive = string | number | boolean | null | undefined;

export interface WithChildren {
  children: ReactNode;
}
export interface DataCellProps extends WithChildren {
  className?: string;
}
export interface DataTableShellProps extends WithChildren {
  className?: string;
}
export interface DataHeaderCellProps extends WithChildren {
  className?: string;
}
export interface DataTableRowProps extends WithChildren {
  className?: string;
}
export interface DataTableHeadRowProps extends WithChildren {}
export interface DataTableHeadProps extends WithChildren {}
export interface DataTableElementProps extends WithChildren {}
export interface DataTableBodyProps extends WithChildren {}
