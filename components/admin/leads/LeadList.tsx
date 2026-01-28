"use client";
import { useState } from "react";
import { getLeadColumns } from "./LeadTableConfig";
import { Lead } from "@/types/types";
import { Eye, FileDown, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/dataTables";

export function LeadList({
  leads,
  onStatusChange,
}: {
  leads: Lead[];
  onStatusChange: (id: string, status: string) => Promise<void>;
}) {
  const [view, setView] = useState<"active" | "archived">("active");

  const filteredLeads = leads.filter((l) =>
    view === "active" ? l.status !== "archived" : l.status === "archived",
  );

  const columns = getLeadColumns(onStatusChange, view === "archived");

  return (
    <div className="space-y-4">
      <div className="flex bg-muted/20 p-1 rounded-lg w-fit border border-white/5">
        <Button
          variant={view === "active" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setView("active")}
        >
          Aktywne ({leads.filter((l) => l.status !== "archived").length})
        </Button>
        <Button
          variant={view === "archived" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setView("archived")}
        >
          Archiwum ({leads.filter((l) => l.status === "archived").length})
        </Button>
      </div>

      <DataTable className="block">
        <DataTable.Table>
          <DataTable.Head columns={columns} />
          <DataTable.Body>
            <DataTable.Rows
              data={filteredLeads}
              columns={columns}
              renderSubComponent={(lead) => (
                <div className="relative p-8 bg-[#0f0f0f]/50 border-y border-white/5 overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/3 blur-[50px] -z-10" />

                  <div className="flex flex-col lg:flex-row gap-8 items-start max-w-screen-xl mx-auto">
                    {/* MESSAGE */}
                    <div className="flex-1 space-y-2 max-w-2xl">
                      <div className="flex items-center gap-2 text-yellow-500/40">
                        <div className="h-1px w-4 bg-yellow-500/30" />
                        <span className="text-[9px] font-black uppercase tracking-[0.15em]">
                          Treść zapytania
                        </span>
                      </div>
                      <p className="text-sm text-white/70 leading-relaxed font-light pl-4 border-l border-white/10 italic">
                        {lead.message ||
                          "Klient nie przesłał dodatkowej wiadomości."}
                      </p>
                    </div>

                    {/* FILE */}
                    {lead.file_url && (
                      <div className="shrink-0 w-full lg:w-64">
                        <div className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                          <div className="flex items-center gap-2 mb-3">
                            <Paperclip className="w-3 h-3 text-blue-400/70" />
                            <span className="text-[9px] font-bold text-white/40 uppercase tracking-tight">
                              Plik klienta
                            </span>
                          </div>

                          <div className="space-y-2">
                            <div className="text-[11px] text-white/60 truncate bg-black/20 px-2 py-1.5 rounded-md border border-white/5">
                              {lead.file_url.split("/").pop()}
                            </div>

                            <div className="flex gap-1.5">
                              <Button
                                variant="ghost"
                                className="flex-1 h-7 text-[10px] bg-white/5 text-white/80 rounded-lg gap-1"
                                asChild
                              >
                                <a
                                  href={lead.file_url}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <Eye className="w-3 h-3" /> Podgląd
                                </a>
                              </Button>

                              <Button
                                className="flex-1 h-7 text-[10px] bg-yellow-600/80 hover:bg-yellow-600 text-white rounded-lg gap-1"
                                asChild
                              >
                                <a href={lead.file_url} download>
                                  <FileDown className="w-3 h-3" /> Pobierz
                                </a>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            />
          </DataTable.Body>
        </DataTable.Table>
      </DataTable>
    </div>
  );
}
