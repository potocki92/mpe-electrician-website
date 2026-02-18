import { DataTableBodyProps } from "@/components/organisms/data-display/types/base.types";

/**
 * Table body wrapper component.
 *
 * Represents the `<tbody>` element.
 *
 * @param props.children - Table rows
 * @returns Table body element
 */
export const DataTableBody = ({ children }: DataTableBodyProps) => {
  return <tbody className="divide-y divide-white/5">{children}</tbody>;
};
