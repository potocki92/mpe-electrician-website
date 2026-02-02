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
  
  const packages = services.filter(
    (s) => s.type === "package" || s.type === "complex"
  );
  const singleServices = services.filter(
    (s) => s.type === "single" || !s.type
  );

  const isServiceSelected = (title: string) => {
    return selectedServices.includes(title) || selectedServices.includes(`KOMPLEKSOWO: ${title}`);
  };

  const handleSelection = (title: string, isPackage: boolean) => {
    const formattedTitle = isPackage ? `KOMPLEKSOWO: ${title}` : title;

    if (isPackage) {
      const isAlreadySelected = selectedServices.includes(formattedTitle);
      if (!isAlreadySelected) {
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
    <div className="space-y-2 w-full">
      <label className="text-sm font-semibold text-white/70 block px-1">
        Wybierz zakres prac:
      </label>
      
      <Popover>
        <PopoverTrigger asChild>
          <div className="flex min-h-[55px] w-full items-center justify-between rounded-xl border border-white/10 bg-black/20 px-3 py-2 cursor-pointer hover:border-yellow-500/50 hover:bg-black/30 transition-all group shadow-inner">
            <div className="flex flex-wrap gap-1.5 max-w-[90%]">
              {selectedServices.length > 0 ? (
                selectedServices.map((serviceTitle) => {
                  const cleanTitle = serviceTitle.replace("KOMPLEKSOWO: ", "");
                  const serviceObj = services.find(s => s.title === cleanTitle);
                  const isPackage = serviceTitle.includes("KOMPLEKSOWO") || serviceObj?.type === "package";

                  return (
                    <Badge
                      key={serviceTitle}
                      className={cn(
                        "font-bold border-none pl-2 pr-1 py-1 text-[10px] sm:text-xs transition-all",
                        isPackage
                          ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.3)]" 
                          : "bg-yellow-500 text-black",
                      )}
                    >
                      <span className="flex items-center gap-1">
                        {isPackage && <Sparkles className="w-2.5 h-2.5" />}
                        {cleanTitle}
                      </span>
                      <X
                        className="w-3.5 h-3.5 ml-1 cursor-pointer p-0.5 rounded-full hover:bg-black/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleService(serviceTitle);
                        }}
                      />
                    </Badge>
                  );
                })
              ) : (
                <span className="text-white/30 text-xs sm:text-sm italic ml-1">
                  Wybierz ofertę...
                </span>
              )}
            </div>
            <ChevronDown className="w-4 h-4 text-white/20 group-hover:text-yellow-500 shrink-0" />
          </div>
        </PopoverTrigger>

        {/* POPRAWA MOBILNA: Szerokość dopasowana do ekranu, ograniczona wysokość ze scrollowaniem */}
        <PopoverContent 
          className="w-[calc(100vw-2rem)] sm:w-[--radix-popover-trigger-width] max-w-2xl bg-[#0F0F0F] border-white/10 p-1 shadow-2xl backdrop-blur-2xl rounded-xl z-[9999]"
          align="center"
          sideOffset={8}
        >
          <div className="max-h-[60vh] sm:max-h-[400px] overflow-y-auto custom-scrollbar p-1 text-white">
            
            {/* PAKIETY */}
            {packages.length > 0 && (
              <div className="space-y-1 mb-4">
                <div className="px-3 py-2 flex items-center justify-between bg-blue-400/5 rounded-t-lg border-b border-white/5 mb-1">
                  <p className="text-[9px] uppercase font-black text-blue-400 tracking-widest flex items-center gap-2">
                    <Sparkles className="w-3 h-3" /> Rekomendowane Pakiety
                  </p>
                </div>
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
                      <div className="flex flex-col pr-2">
                        <span className="text-xs sm:text-sm">{s.title}</span>
                        {s.description && (
                          <span className="text-[10px] text-white/40 font-normal leading-tight mt-0.5">
                            {s.description}
                          </span>
                        )}
                      </div>
                      <div className={cn(
                        "w-4 h-4 rounded-full border flex items-center justify-center shrink-0",
                        isSelected ? "border-blue-400 bg-blue-400" : "border-white/20"
                      )}>
                        {isSelected && <Check className="w-3 h-3 text-black stroke-[3px]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* USŁUGI JEDNOSTKOWE */}
            <div className="space-y-1">
              <p className="px-3 py-2 text-[9px] uppercase font-black text-white/30 tracking-widest flex items-center gap-2 border-t border-white/5 pt-4">
                <Layers className="w-3 h-3" /> Usługi jednostkowe
              </p>
              {singleServices.map((s) => {
                const isSelected = isServiceSelected(s.title);
                return (
                  <div
                    key={s.id}
                    onClick={() => handleSelection(s.title, false)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg text-sm cursor-pointer transition-all border",
                      isSelected
                        ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 font-medium"
                        : "text-white/60 border-transparent hover:bg-white/5",
                    )}
                  >
                    <span className="text-xs sm:text-sm">{s.title}</span>
                    <div className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center shrink-0",
                      isSelected ? "border-yellow-500 bg-yellow-500" : "border-white/20"
                    )}>
                      {isSelected && <Check className="w-3 h-3 text-black stroke-[3px]" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {errors.serviceType && (
        <p className="text-[11px] text-red-500 mt-1 font-medium px-1">
          {errors.serviceType.message}
        </p>
      )}
    </div>
  );
}