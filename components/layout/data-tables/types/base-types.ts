import { HTMLAttributes, ReactNode,
  TdHTMLAttributes, ThHTMLAttributes 
 } from "react";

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
export interface DataHeaderCellProps extends WithChildren, Omit<ThHTMLAttributes<HTMLTableCellElement>, "children"> {
  className?: string;
}
export interface DataTableRowProps extends WithChildren, Omit<HTMLAttributes<HTMLTableRowElement>, "children"> {
  className?: string;
}
export interface DataTableHeadRowProps extends WithChildren {}
export interface DataTableHeadProps extends WithChildren {}
export interface DataTableElementProps extends WithChildren {}
export interface DataTableBodyProps extends WithChildren {}

export type DataCellElementProps = TdHTMLAttributes<HTMLTableCellElement>;