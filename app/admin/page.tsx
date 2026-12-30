"use client";

import { RefreshCw, Wrench, Inbox, Mail, CheckCircle2, Trash2, Eye, EyeOff, Layers3 } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { PushSettings } from "@/components/admin/PushSettings";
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
  const refreshData = useCallback(async (strict = false) => {
    if (!user) return;
    setLoadingData(true);
    setDataError("");
    try {
      const [l, s] = await Promise.all([getLeads(), getAdminServices()]);
      setLeads(l || []);
      setServices(s || []);
    } catch (err) {
      setDataError("Nie udało się pobrać danych. Odśwież panel.");
      if (strict) throw err;
    } finally {
      setLoadingData(false);
    }
  }, [user]);

  const refreshAfterMutation = useCallback(() => refreshData(true), [refreshData]);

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
    { id: "leads", label: "Zgłoszenia", icon: Inbox, count: activeLeads.length },
    { id: "services", label: "Usługi", icon: Wrench, count: services.length },
  ];
  if (isLoading && !user) return (
    <div className="min-h-screen flex items-center justify-center bg-black" aria-label="Sprawdzam dostęp">
      <RefreshCw className="animate-spin text-yellow-500" />
    </div>
  );
  if (!user) return <LoginForm onLogin={login} error={error ?? ""} isLoading={isLoading} />;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AdminHeader refresh={refreshData} onLogout={logout} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Panel zarządzania</h1>
            <p className="mt-1 text-sm text-muted-foreground">MPE Instalacje Elektryczne</p>
          </div>
          <Button variant="outline" className="h-10 rounded-xl" onClick={() => void refreshData()} disabled={loadingData}><RefreshCw className={loadingData ? "size-4 animate-spin" : "size-4"} /> Odśwież</Button>
        </div>
        <PushSettings compact />
        <AdminTabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className={"grid gap-3 " + (activeTab === "leads" ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3")}>
          {(activeTab === "leads" ? [
            { label: "Nowe zgłoszenia", value: newLeadsCount, color: "text-yellow-300", bg: "bg-yellow-500/10", icon: Inbox },
            { label: "W kontakcie", value: activeLeads.filter(l => l.status === "contacted").length, color: "text-sky-300", bg: "bg-sky-500/10", icon: Mail },
            { label: "Zakończone", value: activeLeads.filter(l => l.status === "completed").length, color: "text-emerald-300", bg: "bg-emerald-500/10", icon: CheckCircle2 },
            { label: "Kosz", value: leads.filter(l => l.deleted_at).length, color: "text-muted-foreground", bg: "bg-muted", icon: Trash2 },
          ] : [
            { label: "Wszystkie usługi", value: services.length, color: "text-primary", bg: "bg-primary/10", icon: Layers3 },
            { label: "Widoczne", value: services.filter(s => s.is_active).length, color: "text-emerald-300", bg: "bg-emerald-500/10", icon: Eye },
            { label: "Ukryte", value: services.filter(s => !s.is_active).length, color: "text-muted-foreground", bg: "bg-muted", icon: EyeOff },
          ]).map(item => (
            <div key={item.label} className="min-w-0 rounded-2xl border border-border bg-card p-3 sm:p-5">
              <div className={"mb-3 grid size-8 place-items-center rounded-lg sm:size-9 " + item.bg}><item.icon className={"size-4 " + item.color} /></div>
              <p className="break-words text-xs font-medium text-muted-foreground sm:text-sm">{item.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{loadingData && !leads.length && !services.length ? "–" : item.value}</p>
            </div>
          ))}
        </div>
        {dataError && <p role="alert" className="rounded-lg border border-red-500/30 p-3 text-red-400 text-sm">{dataError}</p>}
        {loadingData && !leads.length && !services.length ? <p className="text-muted-foreground py-8 text-center">Pobieranie danych…</p> :
          activeTab === "leads" ? (
            <LeadList leads={leads} onMutation={refreshAfterMutation} onStatusChange={updateLeadStatus} />
          ) : <ServiceManager services={services} onMutation={refreshAfterMutation} />
        }
      </main>
    </div>
  );
}
