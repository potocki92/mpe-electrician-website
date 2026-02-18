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
    <th className="p-6 text-xs uppercase tracking-widest text-white/50">
      {children}
    </th>
  );
};
