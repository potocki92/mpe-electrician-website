import React from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Service } from "@/types/types";

interface ServicesMobileListProps {
  services: Service[];
  selectedServices: string[];
  expandedId: string | null;
  toggleService: (title: string) => void;
  setExpandedId: (id: string | null) => void;
}

export function ServicesMobileList({
  services,
  selectedServices,
  expandedId,
  toggleService,
  setExpandedId,
}: ServicesMobileListProps) {
  return (
    <div className="md:hidden flex flex-col gap-4">
       {/* Nagłówek 'Tabeli' mobilnej */}
       <div className="flex justify-between px-4 text-xs uppercase tracking-widest font-bold text-white/40 mb-2">
          <span>Usługa</span>
          <span>Cena Netto</span>
       </div>

      {services.map((item) => {
        const isSelected = selectedServices.includes(item.title);
        const isExpanded = expandedId === item.id;

        return (
          <div
            key={item.id}
            className={cn(
              "relative overflow-hidden rounded-xl border bg-white/5 backdrop-blur-xl transition-all",
              isSelected
                ? "border-yellow-500/50 bg-yellow-500/5"
                : "border-white/10"
            )}
          >
            {/* Główny wiersz - klikalny */}
            <div
              onClick={() => setExpandedId(isExpanded ? null : item.id)}
              className="p-4 flex flex-col gap-3 cursor-pointer"
            >
              <div className="flex justify-between items-start gap-3">
                {/* Lewa strona: Strzałka + Tytuł */}
                <div className="flex gap-3 items-start flex-1">
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-white/30 shrink-0 mt-0.5 transition-transform",
                      isExpanded && "rotate-180"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm font-medium leading-tight",
                      isSelected ? "text-yellow-500" : "text-white"
                    )}
                  >
                    {item.title}
                  </span>
                </div>

                {/* Prawa strona: Cena */}
                <div className="text-right shrink-0">
                  <span className="text-yellow-500 font-bold text-sm block">
                    {item.price_from}
                    {item.price_to ? ` - ${item.price_to}` : ""} zł
                  </span>
                  <span className="text-[10px] text-white/30">
                    / {item.unit}
                  </span>
                </div>
              </div>

              {/* Pasek akcji - Przycisk wyboru (teraz widoczny w wierszu) */}
              <div className="flex justify-end pt-2 border-t border-white/5 mt-1">
                 <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleService(item.title);
                    }}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors",
                      isSelected
                        ? "bg-yellow-500 text-black"
                        : "bg-white/5 text-white hover:bg-white/10"
                    )}
                 >
                    {isSelected ? (
                        <>
                           <Check className="w-3 h-3" /> Wybrano
                        </>
                    ) : (
                        <>
                           <Plus className="w-3 h-3" /> Dodaj do wyceny
                        </>
                    )}
                 </button>
              </div>
            </div>

            {/* Rozwinięcie szczegółów */}
            {isExpanded && (
              <div className="px-4 pb-4 pt-0 animate-in slide-in-from-top-2">
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-sm text-white/70 space-y-3">
                    <div>
                        <p className="text-[10px] uppercase text-white/30 mb-1 font-bold">Opis:</p>
                        <p className="leading-relaxed text-xs">{item.description}</p>
                    </div>
                    <div className="pt-2 border-t border-white/5">
                        <ul className="text-xs space-y-1 text-white/50">
                            <li className="flex items-center gap-2">
                                <Check className="w-3 h-3 text-yellow-500" /> Sprzątanie po pracy
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-3 h-3 text-yellow-500" /> Protokół pomiarowy
                            </li>
                        </ul>
                    </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}