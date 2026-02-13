import { ReactNode } from "react";
import { BaseDataRow } from "@/components/atoms/data-display/types";

/**
 * Describes a recursive column definition.
 *
 * @template T Row object type
 */
export interface DataColumn<T extends BaseDataRow> {
  /**
   * Property key of the row object.
   */
  key: keyof T & string;

  /**
   * Header label.
   */
  header: string;

  /**
   * Optional custom render function.
   */
  render?: (row: T) => ReactNode;

  /**
   * Nested column definitions.
   */
  children?: DataColumn<BaseDataRow>[];
}

/**
 * Props for RecursiveDataCell component.
 *
 * @template T Row object type
 */
export interface RecursiveDataCellProps<T extends BaseDataRow> {
  row: T;
  column: DataColumn<T>;
}

/**
 * Props for DataRow component.
 *
 * @template T Row object type
 */
export interface DataRowProps<T extends BaseDataRow> {
  row: T;
  columns: DataColumn<T>[];
}