import { DataListValueProps } from "../types";

/**
 * Value component for mobile list item.
 *
 * Displays field value in standard text style.
 *
 * @param props.children - Value content
 * @returns Styled value element
 */
export const DataListValue = ({ children }: DataListValueProps) => {
  return <div className="text-sm">{children}</div>;
}