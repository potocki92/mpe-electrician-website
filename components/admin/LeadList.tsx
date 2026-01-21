"use client";

import {
  RefreshCw,
  FileText,
  Phone,
  Mail,
  Calendar,
  Trash2,
  ArchiveRestore,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string;
  message: string | null;
  status: string;
  created_at: string;
}

interface LeadListProps {
  leads: Lead[];
  isLoading: boolean;
  onRefresh: () => Promise<void> | void;
  onStatusChange: (id: string, status: string) => Promise<void> | void;
}

const serviceTypeLabels: Record<string, string> = {
  mounting: "Montaż osprzętu",
  installation: "Układanie instalacji",
  switchboard: "Modernizacja rozdzielni",
  led: "Oświetlenie LED",
  other: "Inne",
};

export function LeadList({
  leads,
  isLoading,
  onRefresh,
  onStatusChange,
}: LeadListProps) {
  const [view, setView] = useState<"active" | "archived">("active");
  const filteredLeads = leads.filter((lead) =>
    view === "active" ? lead.status !== "archived" : lead.status === "archived",
  );
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  if (leads.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-12 border border-border rounded-lg bg-card">
        <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>Brak zgłoszeń</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex bg-muted p-1 rounded-lg">
          <Button
            className="cursor-pointer"
            variant={view === "active" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("active")}
          >
            Aktywne
          </Button>
          <Button
            className="cursor-pointer"
            variant={view === "archived" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("archived")}
          >
            Usunięte (Archiwum)
          </Button>
        </div>

        <Button
          className="cursor-pointer"
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={isLoading}
        >
          <RefreshCw
            className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
          />
          Odśwież
        </Button>
      </div>

      <div className="grid gap-4">
        {filteredLeads.length === 0 ? (
          <div className="text-center py-10 border border-dashed rounded-xl">
            <p className="text-muted-foreground">
              Brak zgłoszeń w tej kategorii
            </p>
          </div>
        ) : (
          filteredLeads.map((lead) => (
            <div
              key={lead.id}
              className="bg-card border border-border rounded-xl p-6 space-y-4"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">
                      {lead.name}
                    </h3>
                    <span className="text-[11px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Calendar className="w-3 h-3" />{" "}
                      {formatDate(lead.created_at)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {serviceTypeLabels[lead.service_type] || lead.service_type}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {view === "active" ? (
                    <>
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          onStatusChange(lead.id, e.target.value)
                        }
                        className="text-sm px-3 py-1 rounded-lg border border-border bg-background"
                      >
                        <option value="new">Nowy</option>
                        <option value="contacted">Skontaktowano</option>
                        <option value="completed">Zakończone</option>
                      </select>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="cursor-pointer text-destructive hover:bg-destructive/10"
                        onClick={() => onStatusChange(lead.id, "archived")}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </>
                  ) : (
                    /* Przycisk Przywróć */
                    <Button
                      variant="outline"
                      size="sm"
                      className="cursor-pointer "
                      onClick={() => onStatusChange(lead.id, "new")}
                    >
                      <ArchiveRestore className="w-4 h-4 mr-2" /> Przywróć
                    </Button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="text-sm p-2 bg-background rounded-lg flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" /> {lead.phone}
                </div>
                <div className="text-sm p-2 bg-background rounded-lg flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" /> {lead.email}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
