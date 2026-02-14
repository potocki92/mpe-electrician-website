import { DataHeaderCellProps } from "../types";

/**
 * Atomic table header cell component.
 *
 * Represents a `<th>` element used inside table header rows.
 *
 * @param props.children - Header label
 * @returns Table header cell element
 */
export const DataHeaderCell = ({ children }: DataHeaderCellProps) => {
  return (
    <th className="px-4 py-3 border text-left font-semibold text-sm uppercase tracking-wide">
      {children}
    </th>
  );
};
