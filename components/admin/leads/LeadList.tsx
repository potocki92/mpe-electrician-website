"use client";

import { useState } from "react";
import { FileText, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Lead } from "@/types/types";
import { LeadItem } from "./LeadItem";

interface LeadListProps {
  leads: Lead[];
  onMutation: () => Promise<void>;
  onStatusChange: (id: string, status: string) => Promise<void>;
}

export function LeadList({ leads, onMutation, onStatusChange }: LeadListProps) {
  const [view, setView] = useState<"active" | "archived">("active");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredLeads = leads.filter((lead) =>
    view === "active" ? lead.status !== "archived" : lead.status === "archived",
  );

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await onMutation();
    setIsRefreshing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-border">
        <div className="flex bg-muted p-1 rounded-lg">
          <Button
            variant={view === "active" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("active")}
            className="cursor-pointer"
          >
            Aktywne ({leads.filter((l) => l.status !== "archived").length})
          </Button>
          <Button
            variant={view === "archived" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("archived")}
            className="cursor-pointer"
          >
            Archiwum ({leads.filter((l) => l.status === "archived").length})
          </Button>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="cursor-pointer"
        >
          <RefreshCw
            className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`}
          />
          Odśwież dane
        </Button>
      </div>

      <div className="grid gap-4">
        {filteredLeads.length === 0 ? (
          <div className="text-center py-16 border border-dashed rounded-xl bg-card/50 text-muted-foreground">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="font-medium">Brak zgłoszeń w tej kategorii</p>
          </div>
        ) : (
          filteredLeads.map((lead) => (
            <LeadItem
              key={lead.id}
              lead={lead}
              isArchivedView={view === "archived"}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
