import { ReactNode } from "react";

import { BaseDataRow } from "@/components/atoms/data-display/types";
import { DataColumn } from "@/components/molecules/data-display/types";

/**
 * Base props for grid-like data components.
 *
 * @template T Row object type
 */
export interface BaseGridProps<T extends BaseDataRow> {
  /**
   * Array of row objects.
   */
  data: T[];

  /**
   * Optional column configuration.
   * If not provided, schema may be auto-generated.
   */
  columns?: DataColumn<T>[];
}

/**
 * Props for DataTable organism.
 *
 * @template T Row object type
 */
export interface DataTableProps<
  T extends BaseDataRow,
> extends BaseGridProps<T> {
  renderSubComponent?: (row: T) => ReactNode;
}

/**
 * Props for DataList organism.
 *
 * @template T Row object type
 */
export interface DataListProps<
  T extends BaseDataRow,
> extends BaseGridProps<T> {}

/**
 * Props for ResponsiveDataGrid organism.
 *
 * @template T Row object type
 */
export interface ResponsiveDataGridProps<
  T extends BaseDataRow,
> extends BaseGridProps<T> {
  renderSubComponent?: (row: T) => ReactNode;
}
