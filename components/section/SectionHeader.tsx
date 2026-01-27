import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeaderProps {
  children: ReactNode;
  className?: string;
}

export const SectionHeader = ({ children, className }: SectionHeaderProps) => {
  return (
    <div
      className={cn("text-center mb-12 flex flex-col items-center", className)}
    >
      {children}
    </div>
  );
};