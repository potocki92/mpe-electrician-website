import { ReactNode } from "react";

import { BaseDataRow } from "./base.types";
import { DataColumn } from "./columns.types";

export interface BaseGridProps<T extends BaseDataRow> {
  data: T[];
  columns?: DataColumn<T>[]; // Kolumny powinny być wymagane dla profesjonalnego grida
}

export interface DataTableProps<T extends BaseDataRow> extends BaseGridProps<T> {
  renderSubComponent?: (row: T) => ReactNode;
  onRowClick?: (row: T) => void;
}

export interface DataListProps<T extends BaseDataRow> extends BaseGridProps<T> {
  expandable?: boolean;
  renderSubComponent?: (row: T) => ReactNode;
  expandedId?: T["id"] | null;
  onExpandedChange?: (id: T["id"] | null) => void;
}

export interface ResponsiveDataGridProps<T extends BaseDataRow> extends BaseGridProps<T> {
  renderSubComponent?: (row: T) => ReactNode;
  mobileBreakpoint?: number; 
}