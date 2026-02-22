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
    DataTableShellPropa,
} from "@/components/organisms/data-display/types/base.types";

export interface DataListContainerProps {
    children: ReactNode;
}