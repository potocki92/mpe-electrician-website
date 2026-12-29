"use client";

import { RefreshCw, Settings, Users, ChartNoAxesColumn, ShieldCheck, Inbox, Mail, CheckCircle2, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState, useCallback, useEffect } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminTabs } from "@/components/admin/AdminTabs";
import { LeadList } from "@/components/admin/leads/LeadList";
import { LoginForm } from "@/components/admin/LoginForm";
import { ServiceManager } from "@/components/admin/services/ServiceTableManager";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { getLeads, updateLeadStatus } from "@/lib/supabase/admin-queries";
import { getAdminServices } from "@/lib/supabase/services-queries";
import { AdminTabId, Lead, Service, TabConfig } from "@/types/types";

export default function AdminPage() {
  const { user, isLoading, error, login, logout } = useAdminAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [activeTab, setActiveTab] = useState<AdminTabId>("leads");
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState("");
  const refreshData = useCallback(async () => {
    if (!user) return;
    setLoadingData(true);
    setDataError("");
    try {
      const [l, s] = await Promise.all([getLeads(), getAdminServices()]);
      setLeads(l || []);
      setServices(s || []);
    } catch {
      setDataError("Nie udało się pobrać danych. Odśwież panel.");
    } finally {
      setLoadingData(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) void refreshData();
    else {
      setLeads([]);
      setServices([]);
    }
  }, [user, refreshData]);

  const activeLeads = leads.filter(l => !l.deleted_at);
  const newLeadsCount = activeLeads.filter(l => l.status === "new").length;
  const tabs: TabConfig<AdminTabId>[] = [
    { id: "leads", label: "Zgłoszenia", icon: Users, count: activeLeads.length },
    { id: "services", label: "Usługi", icon: Settings, count: services.length },
  ];
  if (isLoading && !user) return (
    <div className="min-h-screen flex items-center justify-center bg-black" aria-label="Sprawdzam dostęp">
      <RefreshCw className="animate-spin text-yellow-500" />
    </div>
  );
  if (!user) return <LoginForm onLogin={login} error={error ?? ""} isLoading={isLoading} />;

  return (
    <div className="min-h-screen bg-zinc-950 text-foreground">
      <AdminHeader onLogout={logout} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap gap-3 justify-between items-center">
          <div>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Konto właściciela</p>
            <h2 className="text-xl sm:text-2xl font-semibold mt-1">Centrum zarządzania MPE</h2>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm"><Link href="/admin/analytics"><ChartNoAxesColumn className="w-4 h-4 mr-1" /> Analityka</Link></Button>
            <Button variant="outline" size="sm" onClick={refreshData} disabled={loadingData}><RefreshCw className={loadingData ? "w-4 h-4 mr-1 animate-spin" : "w-4 h-4 mr-1"} /> Odśwież</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Nowe zgłoszenia", value: newLeadsCount, color: "text-yellow-400", icon: Inbox },
            { label: "W kontakcie", value: activeLeads.filter(l => l.status === "contacted").length, color: "text-blue-400", icon: Mail },
            { label: "Zakończone", value: activeLeads.filter(l => l.status === "completed").length, color: "text-emerald-400", icon: CheckCircle2 },
            { label: "Kosz", value: leads.filter(l => l.deleted_at).length, color: "text-muted-foreground", icon: Trash2 },
          ].map(item => (
            <div key={item.label} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground flex items-center justify-between gap-2">{item.label}<item.icon className={"h-4 w-4 "+item.color}/></p>
              <p className={"text-2xl font-semibold mt-1 " + item.color}>{loadingData && !leads.length ? "–" : item.value}</p>
            </div>
          ))}
        </div>
        <AdminTabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
        {dataError && <p role="alert" className="rounded-lg border border-red-500/30 p-3 text-red-400 text-sm">{dataError}</p>}
        {loadingData && !leads.length && !services.length ? <p className="text-muted-foreground py-8 text-center">Pobieranie danych…</p> :
          activeTab === "leads" ? (
            <LeadList leads={leads} onMutation={refreshData} onStatusChange={updateLeadStatus} />
          ) : <ServiceManager services={services} onMutation={refreshData} />
        }
      </main>
    </div>
  );
}
