import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const ServiceTitle = ({ title, isExpanded, isSelected }: { title: string; isExpanded?: boolean; isSelected: boolean }) => (
  <div className="flex items-center gap-4">
    <ChevronDown className={cn("w-4 h-4 text-white/20 transition-transform", isExpanded && "rotate-180")} />
    <span className={cn("text-white font-medium transition-colors", isSelected && "text-yellow-500")}>
      {title}
    </span>
  </div>
);