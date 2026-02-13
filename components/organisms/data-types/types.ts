import { BaseDataRow } from "@/components/atoms/data-display/types";
import { DataColumn } from "@/components/molecules/data-display/types";

/**
 * Props for DataTable component.
 *
 * @template T Row object type
 */
export interface DataTableProps<T extends BaseDataRow> {
  data: T[];
  columns?: DataColumn<T>[];
}

/**
 * Props for DataList component.
 *
 * @template T Row object type
 */
export interface DataListProps<T extends BaseDataRow> {
  data: T[];
  columns?: DataColumn<T>[];
}

/**
 * Props for DataListItem component.
 *
 * @template T Row object type
 */
export interface DataListItemProps<T extends BaseDataRow> {
  row: T;
  columns: DataColumn<T>[];
}

/**
 * Props for ResponsiveDataDisplay component.
 *
 * @template T Row object type
 */
export interface ResponsiveDataDisplayProps<T extends BaseDataRow> {
  data: T[];
  columns?: DataColumn<T>[];
}