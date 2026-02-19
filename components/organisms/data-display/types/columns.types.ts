import { ReactNode } from "react";

import { BaseDataRow } from "./base.types";

export interface DataColumn<T extends BaseDataRow> {
  key: keyof T & string;
  header: ReactNode;
  headerClassName?: string;
  bodyCellClassName?: string;
  render?: (item: T, isExpanded?: boolean) => ReactNode;
  children?: DataColumn<T>[];
  meta?: {
    mobile?: {
      variant?: "main" | "secondary" | "action";
    };
  };
}
