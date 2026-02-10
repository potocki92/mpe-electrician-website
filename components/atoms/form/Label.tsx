"use client";
import { LabelHTMLAttributes, ReactNode } from "react";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}
export const Label = ({
  children,
  className,
  ...props
}: LabelProps) => {
  return (
    <label
      {...props}
      className={`text-sm font-semibold text-white/70 block mb-2 ${className ?? ""}`}
    >
      {children}
    </label>
  );
};
