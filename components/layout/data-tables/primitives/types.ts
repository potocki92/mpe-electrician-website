import { ReactNode } from "react";

export type {
    BaseDataRow,
    DataCellProps,
    DataHeaderCellProps,
    DataTableBodyProps,
    DataTableElementProps,
    DataTableHeadProps,
    DataTableHeadRowProps,
    DataTableRowProps,
    DataTableShellProps,
} from "@/components/layout/data-tables/types/base-types";

export interface DataListContainerProps {
    children: ReactNode;
}