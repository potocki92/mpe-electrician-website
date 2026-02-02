import { Check, ChevronDown, X, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { ContactServiceSelectProps } from "@/types/types";

export function ContactServiceSelect({
  services,
  selectedServices,
  toggleService,
  errors,
}: ContactServiceSelectProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-white/70 block">
        Wybrany zakres prac:
      </label>
      <Popover>
        <PopoverTrigger asChild>
          <div className="flex min-h-[55px] w-full items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-2 cursor-pointer hover:border-yellow-500/50 hover:bg-black/30 transition-all group">
            <div className="flex flex-wrap gap-2">
              {selectedServices.length > 0 ? (
                selectedServices.map((s) => {
                  // Sprawdzamy czy to pakiet kompleksowy
                  const isPackage =
                    s.includes("KOMPLEKSOWO") || s.includes("PAKIET");

                  return (
                    <Badge
                      key={s}
                      className={cn(
                        "font-bold border-none pl-2 pr-1 py-1 transition-colors",
                        isPackage
                          ? "bg-blue-600 text-white hover:bg-blue-700" // Inny kolor dla pakietu
                          : "bg-yellow-500 text-black hover:bg-yellow-600",
                      )}
                    >
                      <span className="flex items-center gap-1">
                        {isPackage && <Sparkles className="w-3 h-3" />}
                        {s}
                      </span>
                      <X
                        className="w-3 h-3 ml-1 cursor-pointer hover:scale-120 transition-transform"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleService(s);
                        }}
                      />
                    </Badge>
                  );
                })
              ) : (
                <span className="text-white/30 text-sm">
                  Wybierz usługi z listy lub kliknij w cennik powyżej...
                </span>
              )}
            </div>
            <ChevronDown className="w-4 h-4 text-white/20 group-hover:text-yellow-500 transition-colors shrink-0 ml-2" />
          </div>
        </PopoverTrigger>

        <PopoverContent className="w-[--radix-popover-trigger-width] bg-[#121212] border-white/10 p-2 shadow-2xl backdrop-blur-xl">
          <div className="max-h-64 overflow-y-auto custom-scrollbar space-y-1 text-white">
            <p className="px-3 py-2 text-[10px] uppercase font-black text-white/30 tracking-widest">
              Dostępne usługi jednostkowe
            </p>
            {services.map((s) => {
              const isSelected = selectedServices.includes(s.title);
              return (
                <div
                  key={s.id}
                  onClick={() => toggleService(s.title)}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg text-sm cursor-pointer transition-all border border-transparent",
                    isSelected
                      ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 font-medium"
                      : "text-white/60 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <span>{s.title}</span>
                  {isSelected && <Check className="w-4 h-4" />}
                </div>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>

      {errors.serviceType && (
        <p className="text-xs text-destructive mt-1 font-medium">
          {errors.serviceType.message}
        </p>
      )}
    </div>
  );
}
