"use client"
import { cn } from "@/lib/utils";

interface DataTableRootProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Zewnętrzny kontener tabeli z obsługą przewijania poziomego.
 */
export const TableDataRoot = ({ children, className }: DataTableRootProps) => {
  return (
    <div
      className={cn(
        "overflow-x-auto no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
};
