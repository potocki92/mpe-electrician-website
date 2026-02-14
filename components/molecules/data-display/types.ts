import { ReactNode } from "react";

/**
 * Base row contract for all table/list data.
 */
export interface BaseRow {
  id: string | number;
}

/**
 * Describes a recursive column definition.
 *
 * @template T Row object type
 */
export interface DataColumn<T extends BaseRow> {
  /**
   * Property key of the row object.
   */
  key: keyof T & string;

  /**
   * Header label.
   */
  header: string;

  /**
   * Optional Tailwind / className for header or cell.
   */
  className?: string;

  /**
   * Optional custom render function.
   */
  render?: (row: T) => ReactNode;

  /**
   * Nested column definitions.
   */
  children?: DataColumn<BaseRow>[];
}

/**
 * Props for table row renderer.
 */
export interface TableRowRendererProps<T extends BaseRow> {
  row: T;
  columns: DataColumn<T>[];
}

/**
 * Props for list row renderer.
 */
export interface ListRowRendererProps<T extends BaseRow> {
  row: T;
  columns: DataColumn<T>[];
}

/**
 * Props for recursive table cell.
 */
export interface RecursiveDataCellProps<T extends BaseRow> {
  row: T;
  column: DataColumn<T>;
}