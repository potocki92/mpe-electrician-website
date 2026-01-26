"use client";

import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminTabs } from "@/components/admin/AdminTabs";
import { LeadList } from "@/components/admin/leads/LeadList";
import { LoginForm } from "@/components/admin/LoginForm";
import { ServiceManager } from "@/components/admin/services/ServiceManager";
import {
  getAdminSession,
  getLeads,
  signInAdmin,
  signOutAdmin,
  updateLeadStatus,
} from "@/lib/supabase/admin-queries";
import { getAdminServices } from "@/lib/supabase/services-queries";
import { activeLeadsCount } from "@/lib/utils";
import { Lead, TabConfig } from "@/types/types";
import { RefreshCw, Settings, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<"leads" | "services">("leads");
  const navigationTabs: TabConfig[] = [
    {
      id: "leads",
      label: "Zgłoszenia",
      icon: Users,
      count: activeLeadsCount(leads),
    },
    {
      id: "services",
      label: "Usługi",
      icon: Settings,
      count: services.length,
    },
    // Przykład skalowalności:
    // { id: "portfolio", label: "Realizacje", icon: Briefcase, count: 0 },
    // { id: "notifications", label: "Powiadomienia", icon: Bell, count: 5 },
  ];
  useEffect(() => {
    async function checkSession() {
      const session = await getAdminSession();
      if (session?.user?.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL!) {
        setUser(session.user);
        await refreshAllData();
      }
      setIsLoading(false);
    }
    checkSession();
  }, []);

  const refreshAllData = useCallback(async () => {
    try {
      const [leadsData, servicesData] = await Promise.all([
        getLeads(),
        getAdminServices(),
      ]);
      setLeads(leadsData || []);
      setServices(servicesData || []);
    } catch (err) {
      console.error("Błąd podczas pobierania danych:", err);
    }
  }, []);
  useEffect(() => {
    const initAdmin = async () => {
      setIsLoading(true);
      const session = await getAdminSession();
      if (session) {
        setUser(session.user);
        await refreshAllData(); // Pobierz dane jeśli sesja już istnieje
      }
      setIsLoading(false);
    };
    initAdmin();
  }, [refreshAllData]);

  const handleLogin = async () => {
    setIsLoading(true);
    setError("");

    try {
      const loggedInUser = await signInAdmin(password);
      if (loggedInUser) {
        setUser(loggedInUser);
        await refreshAllData();
      }
    } catch (err) {
      setError("Wystąpił nieoczekiwany błąd");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setUser(null);
    setLeads([]);
    setServices([]);
    setPassword("");
  };

  if (isLoading && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <RefreshCw className="animate-spin" />
      </div>
    );
  }

  if (!user)
    return (
      <LoginForm
        password={password}
        setPassword={setPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        error={error}
        isLoading={isLoading}
        onLogin={handleLogin}
      />
    );
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader onLogout={handleLogout} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <AdminTabs
          tabs={navigationTabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab === "leads" && (
          <LeadList
            leads={leads}
            onMutation={refreshAllData} // Przekazujemy funkcję odświeżania
            onStatusChange={async (id, status) => {
              await updateLeadStatus(id, status);
              await refreshAllData(); // Po zmianie statusu odświeżamy wszystko (licznik też!)
            }}
          />
        )}
        {activeTab === "services" && (
          <ServiceManager services={services} onMutation={refreshAllData} />
        )}
      </main>
    </div>
  );
}
