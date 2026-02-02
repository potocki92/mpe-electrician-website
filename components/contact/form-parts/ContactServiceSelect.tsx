"use client";

import { Check, ChevronDown, X, Sparkles, Layers } from "lucide-react";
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
  const isServiceSelected = (title: string) => {
    return (
      selectedServices.includes(title) ||
      selectedServices.includes(`KOMPLEKSOWO: ${title}`)
    );
  };
  const packages = services.filter(
    (s) => s.type === "package" || s.type === "complex",
  );
  const singleServices = services.filter((s) => s.type === "single" || !s.type);

  // Funkcja obsługująca logikę wyboru
  const handleSelection = (title: string, isPackage: boolean) => {
    // Jeśli wybieramy pakiet kompleksowy, używamy formatu zgodnego z cennikiem
    const formattedTitle = isPackage ? `KOMPLEKSOWO: ${title}` : title;

    if (isPackage) {
      const isAlreadySelected = selectedServices.includes(formattedTitle);

      if (!isAlreadySelected) {
        // Odznaczamy inne pakiety kompleksowe, aby zachować wybór tylko jednego
        packages.forEach((pkg) => {
          const pkgWithPrefix = `KOMPLEKSOWO: ${pkg.title}`;
          if (selectedServices.includes(pkgWithPrefix)) {
            toggleService(pkgWithPrefix);
          }
        });
        toggleService(formattedTitle);
      } else {
        toggleService(formattedTitle);
      }
    } else {
      toggleService(title);
    }
  };
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-white/70 block">
        Wybierz zakres prac:
      </label>

      <Popover>
        <PopoverTrigger asChild>
          <div className="flex min-h-13.75 w-full items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-2 cursor-pointer hover:border-yellow-500/50 hover:bg-black/30 transition-all group shadow-inner">
            <div className="flex flex-wrap gap-2">
              {selectedServices.length > 0 ? (
                selectedServices.map((serviceTitle) => {
                  const serviceObj = services.find(
                    (s) => s.title === serviceTitle,
                  );
                  const isPackage =
                    serviceObj?.type === "package" ||
                    serviceObj?.type === "complex";

                  return (
                    <Badge
                      key={serviceTitle}
                      className={cn(
                        "font-bold border-none pl-2 pr-1 py-1 transition-all animate-in zoom-in-95",
                        isPackage
                          ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.3)]"
                          : "bg-yellow-500 text-black",
                      )}
                    >
                      <span className="flex items-center gap-1">
                        {(isPackage || serviceObj?.is_featured) && (
                          <Sparkles className="w-3 h-3 animate-pulse" />
                        )}
                        {serviceTitle}
                      </span>
                      <X
                        className="w-4 h-4 ml-1 cursor-pointer hover:scale-125 transition-transform p-0.5 rounded-full hover:bg-black/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleService(serviceTitle);
                        }}
                      />
                    </Badge>
                  );
                })
              ) : (
                <span className="text-white/30 text-sm italic">
                  Kliknij, aby wybrać ofertę...
                </span>
              )}
            </div>
            <ChevronDown className="w-4 h-4 text-white/20 group-hover:text-yellow-500 transition-colors shrink-0 ml-2" />
          </div>
        </PopoverTrigger>

        <PopoverContent
          className="w-[--radix-popover-trigger-width] bg-[#0F0F0F] border-white/10 p-2 shadow-2xl backdrop-blur-2xl rounded-xl z-[9999]"
          align="start"
        >
          {/* Usunięty scroll zgodnie z prośbą */}
          <div className="h-auto space-y-4 p-1 text-white">
            {/* SEKCJA PAKIETÓW */}
            {packages.length > 0 && (
              <div className="space-y-1">
                <p className="px-3 py-2 text-[10px] uppercase font-black text-blue-400 tracking-widest flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> Rekomendowane Pakiety
                </p>
                <span className="text-[9px] text-blue-400/50 italic">
                  Wybierz jeden
                </span>
                {packages.map((s) => {
                  const isSelected = isServiceSelected(s.title);
                  return (
                    <div
                      key={s.id}
                      onClick={() => handleSelection(s.title, true)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg text-sm cursor-pointer transition-all border",
                        isSelected
                          ? "bg-blue-600/20 text-blue-400 border-blue-600/30 font-bold"
                          : "text-white/80 border-transparent hover:bg-blue-600/10",
                      )}
                    >
                      <div className="flex flex-col">
                        <span>{s.title}</span>
                        {s.description && (
                          <span className="text-[10px] text-white/40 font-normal group-hover:text-blue-400/60 leading-tight mt-0.5">
                            {s.description}
                          </span>
                        )}
                      </div>
                      {isSelected && <Check className="w-4 h-4" />}
                    </div>
                  );
                })}
              </div>
            )}

            {/* SEKCJA USŁUG POJEDYNCZYCH */}
            <div className="space-y-1">
              <p className="px-3 py-2 text-[10px] uppercase font-black text-white/30 tracking-widest flex items-center gap-2 border-t border-white/5 pt-4">
                <Layers className="w-3 h-3" /> Usługi jednostkowe
              </p>
              {singleServices.map((s) => {
                const isSelected = selectedServices.includes(s.title);
                return (
                  <div
                    key={s.id}
                    onClick={() => handleSelection(s.title, false)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg text-sm cursor-pointer transition-all border",
                      isSelected
                        ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 font-medium"
                        : "text-white/60 border-transparent hover:bg-white/5 hover:text-white",
                    )}
                  >
                    <span>{s.title}</span>
                    <div
                      className={cn(
                        "w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0 ml-4",
                        isSelected
                          ? "border-yellow-500 bg-yellow-500"
                          : "border-white/20 group-hover:border-yellow-500/40",
                      )}
                    >
                      {isSelected && (
                        <Check className="w-3 h-3 text-black stroke-[3px]" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {errors.serviceType && (
        <p className="text-[11px] text-red-500 mt-1 font-medium animate-in fade-in slide-in-from-top-1">
          {errors.serviceType.message}
        </p>
      )}
    </div>
  );
}
