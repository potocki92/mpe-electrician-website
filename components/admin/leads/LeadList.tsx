"use client";
import { useState } from "react";
import { getLeadColumns } from "./LeadTableConfig";
import { Lead } from "@/types/types";
import { Paperclip } from "lucide-react";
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

      <DataTable
        data={filteredLeads}
        columns={columns}
        renderSubComponent={(lead) => (
          <div className="p-8 bg-[#0f0f0f]/50 border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 blur-[100px] -z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-3 text-yellow-500/50">
                  <div className="h-1px w-8 bg-yellow-500/30" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                    Treść zapytania
                  </span>
                </div>
                <div className="relative">
                  <p className="text-lg text-white/90 leading-relaxed font-light pl-6 border-l-2 border-yellow-500/20">
                    {lead.message
                      ? lead.message
                      : "Klient nie przesłał dodatkowej wiadomości."}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {lead.file_url && (
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-white/30 uppercase tracking-widest text-blue-400">
                        Załącznik
                      </span>
                      <Paperclip className="w-4 h-4 text-blue-400/50" />
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="text-sm font-medium text-white/70 truncate border-b border-white/5 pb-2">
                        {lead.file_url.split("/").pop()}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="secondary"
                          className="flex-1 bg-white/10 hover:bg-white/20 border-none text-xs h-9 rounded-xl"
                          asChild
                        >
                          <a
                            href={lead.file_url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Podgląd
                          </a>
                        </Button>
                        <Button
                          className="bg-yellow-600 hover:bg-yellow-700 text-white flex-1 text-xs h-9 rounded-xl"
                          asChild
                        >
                          <a href={lead.file_url} download>
                            Pobierz
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        getTableClassName={"block"}
      />
    </div>
  );
}
