import { cn } from "@/lib/utils";
import { HTMLAttributes, ReactNode } from "react";

interface StepContentProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}
export const StepContent = ({ children, className }: StepContentProps) => (
  <div
    className={cn(
      "flex flex-col overflow-hidden transition-all duration-500 ease-in-out",
      className,
    )}
  >
    {children}
  </div>
);
