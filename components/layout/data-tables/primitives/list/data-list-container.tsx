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
  return <div className="overflow-hidden bg-white/3 backdrop-blur-sm rounded-xl border borde-white/5 isolate shadow-[0_8px_30px_rgba(0,0,0,0.18)]">{children}</div>;
}