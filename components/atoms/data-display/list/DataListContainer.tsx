import { DataListContainerProps } from "../types";

/**
 * Container component for mobile list layout.
 *
 * Used as an alternative representation of table data
 * in smaller viewports.
 *
 * @param props.children - List items
 * @returns Vertical stack container
 */
export const DataListContainer = ({ children }: DataListContainerProps) => {
  return <div className="space-y-4">{children}</div>;
}