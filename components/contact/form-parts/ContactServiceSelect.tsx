import { Check, ChevronDown, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Service } from "@/types/types"; // Upewnij się, że importujesz typ Service
import { FieldErrors } from "react-hook-form";
import { ContactFormData } from "../contactSchema";

interface ContactServiceSelectProps {
  services: Service[];
  selectedServices: string[];
  toggleService: (title: string) => void;
  errors: FieldErrors<ContactFormData>;
}

export function ContactServiceSelect({
  services,
  selectedServices,
  toggleService,
  errors,
}: ContactServiceSelectProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-white/70 block">
        Interesujące mnie usługi:
      </label>
      <Popover>
        <PopoverTrigger asChild>
          <div className="flex min-h-[55px] w-full items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-2 cursor-pointer hover:border-yellow-500/50 hover:bg-black/30 transition-all group">
            <div className="flex flex-wrap gap-2">
              {selectedServices.length > 0 ? (
                selectedServices.map((s) => (
                  <Badge
                    key={s}
                    className="bg-yellow-500 text-black hover:bg-yellow-600 font-bold border-none pl-2 pr-1 py-1"
                  >
                    {s}
                    <div
                      role="button"
                      className="ml-1 p-0.5 hover:bg-black/10 rounded-full transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleService(s);
                      }}
                    >
                      <X className="w-3 h-3" />
                    </div>
                  </Badge>
                ))
              ) : (
                <span className="text-white/30 text-sm group-hover:text-white/50 transition-colors">
                  Wybierz usługi z listy...
                </span>
              )}
            </div>
            <ChevronDown className="w-4 h-4 text-white/20 group-hover:text-yellow-500 transition-colors" />
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] bg-[#121212] border-white/10 p-2 shadow-2xl backdrop-blur-xl">
          <div className="max-h-64 overflow-y-auto custom-scrollbar space-y-1">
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
        <p className="text-xs text-destructive animate-in slide-in-from-top-1">
          {errors.serviceType.message as string}
        </p>
      )}
    </div>
  );
}
