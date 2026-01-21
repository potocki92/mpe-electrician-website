"use client";

import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminTabs } from "@/components/admin/AdminTabs";
import { LeadList } from "@/components/admin/LeadList";
import { LoginForm } from "@/components/admin/LoginForm";
import { ServiceManager } from "@/components/admin/ServiceManager";
import {
  getAdminSession,
  getLeads,
  signInAdmin,
  signOutAdmin,
  updateLeadStatus,
} from "@/lib/supabase/admin-queries";
import { activeLeadsCount } from "@/lib/utils";
import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string;
  preferred_date: string | null;
  message: string | null;
  photo_url: string | null;
  status: string;
  created_at: string;
}
export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<"leads" | "services">("leads");

  useEffect(() => {
    async function checkSession() {
      const session = await getAdminSession();
      if (session?.user?.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL!) {
        setUser(session.user);
        await loadLeads();
      }
      setIsLoading(false);
    }
    checkSession();
  }, []);

  const loadLeads = async () => {
    try {
      const data = await getLeads();
      setLeads(data || []);
    } catch (err) {
      console.error("Błąd pobierania zgłoszeń");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const loggedUser = await signInAdmin(password);
      setUser(loggedUser);
      await loadLeads();
    } catch (err: any) {
      setError("Nieprawidłowe dane logowania");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setUser(null);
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
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          count={activeLeadsCount(leads)}
        />

        {activeTab === "leads" ? (
          <LeadList
            leads={leads}
            isLoading={isLoading}
            onRefresh={loadLeads}
            onStatusChange={async (id, status) => {
              await updateLeadStatus(id, status);
              await loadLeads();
            }}
          />
        ) : (
          <div className="text-foreground">
            <ServiceManager />
          </div>
        )}
      </main>
    </div>
  );
}
