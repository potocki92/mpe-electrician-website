import React, { forwardRef } from "react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TriggerProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> {
  value: Date | undefined;
}

export const ContactCalendarTrigger = forwardRef<
  HTMLButtonElement,
  TriggerProps
>(({ value, className, ...props }, ref) => {
  return (
    <Button
      {...props}
      ref={ref}
      variant="outline"
      className={cn(
        "cursor-pointer w-full justify-start text-left font-normal bg-black/20 border-white/10 h-14 rounded-xl focus:border-yellow-500/50 transition-all",
        !value && "text-white/40",
        className,
      )}
    >
      <CalendarIcon className="mr-2 h-5 w-5 text-yellow-500" />
      {value ? (
        format(value, "PPP", { locale: pl })
      ) : (
        <span>Wybierz datę...</span>
      )}
    </Button>
  );
});

ContactCalendarTrigger.displayName = "ContactCalendarTrigger";
