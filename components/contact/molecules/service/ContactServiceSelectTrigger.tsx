import { useServiceSelection } from "@/hooks/useServiceSelection";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { forwardRef } from "react";
import { useServices } from "@/hooks/useServices";
import { ServiceType } from "@/types/types";
import { ContactServiceBadge } from "@/components/contact/atoms/service";

export const ContactServiceSelectTrigger = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { selectedServices, removeServices } = useServiceSelection();
  const { services } = useServices();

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

        {selectedServices.map((serviceId) => {
          const service = services.find((s) => s.id === serviceId);
          if (!service) return null;

          return (
            <ContactServiceBadge
              key={service.id}
              title={service.title}
              isPackage={service.type === ServiceType.COMPLEX}
              onRemove={() => removeServices([service.id])}
            />
          );
        })}
      </div>

      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
    </div>
  );
});
ContactServiceSelectTrigger.displayName = "ContactServiceSelectTrigger";
