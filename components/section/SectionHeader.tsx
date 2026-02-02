import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeaderProps {
  children: ReactNode;
  className?: string;
}

export const SectionHeader = ({ children, className }: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "text-center m-12 mt-0 flex flex-col items-center",
        className,
      )}
    >
      {children}
    </div>
  );
};
