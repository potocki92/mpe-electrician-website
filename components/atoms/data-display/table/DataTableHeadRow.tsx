import { DataTableHeadRowProps } from "@/components/organisms/data-display/types/base.types";

/**
 * Table header row component.
 *
 * Represents a styled `<tr>` inside `<thead>`.
 *
 * @param props.children - Header cells
 * @returns Table header row element
 */
export const DataTableHeadRow = ({ children }: DataTableHeadRowProps) => {
  return <tr className="border-b border-white/10 bg-black/40">{children}</tr>;
};
