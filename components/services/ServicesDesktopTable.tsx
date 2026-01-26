import React from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Service } from "@/types/types";

interface ServicesDesktopTableProps {
  services: Service[];
  selectedServices: string[];
  expandedId: string | null;
  toggleService: (title: string) => void;
  setExpandedId: (id: string | null) => void;
}

export function ServicesDesktopTable({
  services,
  selectedServices,
  expandedId,
  toggleService,
  setExpandedId,
}: ServicesDesktopTableProps) {
  return (
    <div className="hidden md:block overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-black/40">
            <th className="p-6 text-xs uppercase tracking-widest text-white/50">
              Usługa
            </th>
            <th className="p-6 text-xs uppercase tracking-widest text-yellow-500">
              Cena Netto
            </th>
            <th className="p-6 text-xs uppercase tracking-widest text-white/50 text-right">
              Wybór
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {services.map((item) => {
            const isSelected = selectedServices.includes(item.title);
            const isExpanded = expandedId === item.id;

            return (
              <React.Fragment key={item.id}>
                <tr
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className={cn(
                    "group cursor-pointer transition-all duration-300 hover:bg-white/5",
                    isSelected &&
                      "bg-yellow-500/10 shadow-[inset_4px_0_0_0_#eab308]",
                  )}
                >
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 text-white/20 transition-transform",
                          isExpanded && "rotate-180",
                        )}
                      />
                      <span
                        className={cn(
                          "text-white font-medium transition-colors",
                          isSelected && "text-yellow-500",
                        )}
                      >
                        {item.title}
                      </span>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="text-yellow-500 font-bold whitespace-nowrap">
                      {item.price_from}
                      {item.price_to ? ` - ${item.price_to}` : ""} zł
                      <span className="text-[10px] text-white/30 ml-1 font-normal">
                        / {item.unit}
                      </span>
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleService(item.title);
                      }}
                      className={cn(
                        "cursor-pointer p-2 rounded-full border transition-all inline-flex items-center justify-center",
                        isSelected
                          ? "bg-yellow-500 border-yellow-500 text-black scale-110"
                          : "border-white/20 text-white/20 hover:border-yellow-500 hover:text-yellow-500",
                      )}
                    >
                      {isSelected ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Plus className="w-5 h-5" />
                      )}
                    </button>
                  </td>
                </tr>
                {/* Szczegóły rozwinięcia */}
                {isExpanded && (
                  <tr className="bg-white/[0.02]">
                    <td
                      colSpan={3}
                      className="p-8 text-white/70 animate-in fade-in slide-in-from-top-2 duration-300"
                    >
                      <div className="flex gap-8 items-start">
                        <div className="flex-1 space-y-3">
                          <h4 className="text-white font-bold uppercase text-xs tracking-widest">
                            Co obejmuje ta usługa?
                          </h4>
                          <p className="text-sm leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="w-64 p-4 rounded-xl bg-black/40 border border-white/5">
                          <p className="text-[10px] uppercase text-white/40 mb-2">
                            Standard MPE:
                          </p>
                          <ul className="text-xs space-y-2">
                            <li className="flex items-center gap-2">
                              <Check className="w-3 h-3 text-yellow-500" />{" "}
                              Sprzątanie po pracy
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-3 h-3 text-yellow-500" />{" "}
                              Protokół pomiarowy
                            </li>
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
