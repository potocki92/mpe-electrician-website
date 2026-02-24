import { ReactNode } from "react";

import { BaseDataRow } from "@/components/layout/data-tables/types/base-types";
import { DataColumn } from "@/components/layout/data-tables/types/columns-types";

export type BaseRow = BaseDataRow;
export type { DataColumn };

export interface TableRowRendererProps<T extends BaseRow> {
    row: T;
    columns: DataColumn<T>[];
    isExpended: boolean;
    onRowClick?: () => void;
    renderSubComponent?: (row: T) => ReactNode;
}

export interface RecursiveDataCell<T extends BaseRow> {
    row: T;
    column: DataColumn<T>;
    isExpended?: boolean;
}