import { ReactNode } from "react";

import { BaseDataRow } from "./base-types";
import { DataColumn } from "./columns-types";

export interface TableRowRendererProps<T extends BaseDataRow> {
  row: T;
  columns: DataColumn<T>[];
  isExpanded: boolean;
  onToggleExpand: () => void;
  renderSubComponent?: (row: T) => ReactNode;
}

export interface ListRowRendererProps<T extends BaseDataRow> {
  row: T;
  columns: DataColumn<T>[];
}

/**
 * Rozwiązanie błędu "cannot be used to index type T"
 * wewnątrz RecursiveDataCell.
 */
export interface RecursiveDataCellProps<T extends BaseDataRow> {
  row: T;
  column: DataColumn<T>;
  isExpanded?: boolean;
}