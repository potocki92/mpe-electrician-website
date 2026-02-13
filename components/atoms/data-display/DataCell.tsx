import { DataCellProps } from "./types";

/**
 * Atomic table cell component.
 *
 * @param props.children Content rendered inside the cell
 * @returns Table cell element
 */
export function DataCell({ children }: DataCellProps) {
  return (
    <td className="px-4 py-3 border align-top text-sm">
      {children}
    </td>
  );
}