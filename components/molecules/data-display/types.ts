import { ReactNode } from "react";

import { BaseDataRow } from "@/components/organisms/data-display/types/base.types";
import { DataColumn } from "@/components/organisms/data-display/types/columns.types";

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