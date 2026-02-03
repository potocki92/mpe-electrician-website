import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICE_TYPE } from "@/types/types";

type ServiceCheckIconProps = {
  active: boolean;
  variant: SERVICE_TYPE;
};
export const ServiceCheckIcon = ({
  active,
  variant,
}: ServiceCheckIconProps) => {
  if (!active) {
    return <div className="w-4 h-4 rounded border border-white/20" />;
  }

  return (
    <div
      className={cn(
        "w-4 h-4 rounded flex items-center justify-center",
        variant === SERVICE_TYPE.PACKAGE
          ? "bg-blue-400 border-blue-400"
          : "bg-yellow-500 border-yellow-500",
      )}
    >
      <Check className="w-3 h-3 text-black stroke-[3px]" />
    </div>
  );
};
