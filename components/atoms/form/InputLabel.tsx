import { LabelHTMLAttributes, ReactNode } from "react";

interface InputLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}
export const InputLabel = ({
  children,
  className,
  ...props
}: InputLabelProps) => {
  return (
    <label
      {...props}
      className={`text-sm font-semibold text-white/70 block mb-2 ${className ?? ""}`}
    >
      {children}
    </label>
  );
};
