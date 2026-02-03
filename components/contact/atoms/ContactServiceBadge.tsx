import { X, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ContactServiceBadgeProps = {
  title: string;
  isPackage?: boolean;
  onRemove?: () => void;
};
export const ContactServiceBadge = ({
  title,
  isPackage,
  onRemove,
}: ContactServiceBadgeProps) => {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "font-bold border-none pl-2 pr-1 py-1 text-[10px] sm:text-xs",
        isPackage
          ? "bg-blue-500/20 text-blue-200 border-blue-500/30 hover:bg-blue-500/30"
          : "bg-yellow-500/10 text-yellow-200 border-yellow-500/20 hover:bg-yellow-500/20",
      )}
    >
      <span className="flex items-center gap-1">
        {isPackage && <Sparkles className="w-2.5 h-2.5" />}
        {title}
      </span>
      <X className="w-3.5 h-3.5 ml-1 cursor-pointer" onClick={onRemove} />
    </Badge>
  );
};
