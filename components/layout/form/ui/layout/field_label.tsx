/** ui/layout/field_label.tsx - module in form layout architecture. */
"use client";
import { LabelHTMLAttributes, ReactNode } from "react";

interface FieldLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}
export const FieldLabel = ({
  children,
  className,
  ...props
}: FieldLabelProps) => {
  return (
    <label
      {...props}
      className={`text-sm font-semibold text-white/70 block mb-2 ${className ?? ""}`}
    >
      {children}
    </label>
  );
};
