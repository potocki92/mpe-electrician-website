"use client";

import { useState, useCallback, useEffect } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminTabs } from "@/components/admin/AdminTabs";
import { LeadList } from "@/components/admin/leads/LeadList";
import { LeadEditDialog } from "@/components/admin/leads/LeadEditDialog";
import { LoginForm } from "@/components/admin/LoginForm";
import { ServiceManager } from "@/components/admin/services/ServiceTableManager";
import { RefreshCw, Settings, Users } from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import {
  deleteLead,
  getLeads,
  updateLeadStatus,
} from "@/lib/supabase/admin-queries";
import { getAdminServices } from "@/lib/supabase/services-queries";
import { AdminTabId, Lead, Service, TabConfig } from "@/types/types";

export default function AdminPage() {
  const { user, isLoading, error, login, logout } = useAdminAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [activeTab, setActiveTab] = useState<AdminTabId>("leads");
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const handleDeleteLead = async (id: string) => {
    try {
      await deleteLead(id);
      await refreshData();
    } catch (err) {
      alert("Nie udało się usunąć zgłoszenia.");
    }
  };
  const refreshData = useCallback(async () => {
    if (!user) return;
    const [l, s] = await Promise.all([getLeads(), getAdminServices()]);
    setLeads(l || []);
    setServices(s || []);
  }, [user]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const newLeadsCount = leads.filter(
    (l) => l.status === "new" || l.status === "pending",
  ).length;
  const tabs: TabConfig<AdminTabId>[] = [
    {
      id: "leads",
      label: "Zgłoszenia",
      icon: Users,
      count: (
        <div className="flex items-center gap-2">
          <span>{leads.length}</span>
          {newLeadsCount > 0 && (
            <span className="bg-yellow-500 text-black text-[10px] px-1.5 py-0.5 rounded-full font-bold animate-pulse">
              {newLeadsCount} NOWE
            </span>
          )}
        </div>
      ),
    },
    { id: "services", label: "Usługi", icon: Settings, count: services.length },
  ];

  if (isLoading && !user)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <RefreshCw className="animate-spin text-yellow-500" />
      </div>
    );

  if (!user)
    return <LoginForm onLogin={login} error={error} isLoading={isLoading} />;

  return (
    <div className="min-h-screen bg-zinc-950">
      <AdminHeader onLogout={logout} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AdminTabs
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="mt-8">
          {activeTab === "leads" ? (
            <LeadList
              leads={leads}
              onEdit={async (lead) => {
                setEditingLead(lead);
                if (lead.status === "new" || lead.status === "pending") {
                  await updateLeadStatus(lead.id, "processing");
                  refreshData();
                }
              }}
              onStatusChange={async (id, s) => {
                await updateLeadStatus(id, s);
                refreshData();
              }}
              onDelete={handleDeleteLead}
            />
          ) : (
            <ServiceManager services={services} onMutation={refreshData} />
          )}
        </div>
      </main>

      <LeadEditDialog
        lead={editingLead}
        onClose={() => setEditingLead(null)}
        onSave={async () => {
          await refreshData();
          setEditingLead(null);
        }}
      />
    </div>
  );
}
