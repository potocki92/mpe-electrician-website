import { useServiceSelection } from "@/hooks/useServiceSelection";
import { cn } from "@/lib/utils";
import { ContactServiceBadge } from "../atoms/ContactServiceBadge";
import { ChevronDown } from "lucide-react";
import { forwardRef } from "react";
import { COMPLEX } from "@/constants/contact";

export const ContactServiceSelectTrigger = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { selectedServices, removeService } = useServiceSelection();

  return (
    <div
      ref={ref}
      {...props}
      className={cn(
        "relative flex min-h-12.5 w-full items-center justify-between rounded-xl border bg-white/5 px-3 py-2 text-sm shadow-sm transition-colors hover:bg-white/10 cursor-pointer",
        selectedServices.length > 0 ? "border-blue-500/50" : "border-white/10",
        className,
      )}
    >
      <div className="flex flex-wrap gap-1.5 mr-6">
        {selectedServices.length === 0 && (
          <span className="text-white/40 italic">
            Kliknij, aby wybrać usługi...
          </span>
        )}

        {selectedServices.map((serviceTitle) => {
          const isComplex = serviceTitle.startsWith(`${COMPLEX}:`);
          const displayTitle = serviceTitle.replace(`${COMPLEX}: `, "");

          return (
            <ContactServiceBadge
              key={serviceTitle}
              title={displayTitle}
              isPackage={isComplex}
              onRemove={() => removeService(serviceTitle)}
            />
          );
        })}
      </div>

      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
    </div>
  );
});
ContactServiceSelectTrigger.displayName = "ContactServiceSelectTrigger";
