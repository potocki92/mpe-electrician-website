"use client";
import { Suspense, useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  RefreshCw,
  Calculator,
  Package,
  Sparkles,
  Images,
  ChartNoAxesColumn,
  ShieldCheck,
  Wallet,
  Wrench,
  ChevronRight,
  CalendarDays,
  Inbox,
  FolderKanban,
  Receipt,
  UserPlus,
  FolderPlus,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { PushSettings } from "@/components/admin/PushSettings";
import { LeadList } from "@/components/admin/leads/LeadList";
import { LoginForm } from "@/components/admin/LoginForm";
import { ServiceManager } from "@/components/admin/services/ServiceTableManager";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { getLeads, updateLeadStatus } from "@/lib/supabase/admin-queries";
import { getAdminServices } from "@/lib/supabase/services-queries";
import { createClient } from "@/lib/supabase/client";
import type { Lead, Service } from "@/types/types";
import { overview, type Workspace } from "@/lib/crm";
import { warsaw, datePL } from "@/lib/work";
import { Records } from "@/components/admin/Records";

async function rows<T>(table: string, fields = "*") {
  const list: T[] = [];
  for (let i = 0; ; i += 250) {
    const { data, error } = await createClient()
      .from(table)
      .select(fields)
      .order("id")
      .range(i, i + 249);
    if (error) throw error;
    list.push(...(data as unknown as T[]));
    if (data.length < 250) return list;
  }
}
const tools = [
  ["Nuna AI", "/admin/nuna", Sparkles],
  ["Finanse", "/admin/finanse", Wallet],
  ["Magazyn i zakupy", "/admin/realizacja", Package],
  ["Harmonogram", "/admin/realizacja?tab=schedule", CalendarDays],
  ["Kalkulator", "/admin/kalkulator", Calculator],
  ["Usługi i cennik", "/admin?view=services", Wrench],
  ["Realizacje na stronie", "/admin/realizacje", Images],
  ["Analityka", "/admin/analytics", ChartNoAxesColumn],
  ["Dostęp i historia", "/admin/dostep", ShieldCheck],
] as const;
const box = "rounded-2xl border bg-card p-4 sm:p-5";
const titles: Record<string, string> = {
  home: "Pulpit",
  leads: "Klienci",
  clients: "Klienci",
  projects: "Projekty",
  services: "Usługi i cennik",
  more: "Więcej",
};
function Dashboard({ data, leads }: { data: Workspace; leads: Lead[] }) {
  const day = warsaw();
  const { today, due, active, estimates } = overview(data, day);
  const fresh = leads.filter((l) => !l.deleted_at && l.status === "new");
  const balance =
    (["PLN", "EUR"] as const)
      .filter((k) => due[k])
      .map((k) =>
        (due[k] / 100).toLocaleString("pl-PL", {
          style: "currency",
          currency: k,
        }),
      )
      .join(" · ") || "0 zł";
  const metrics = [
    ["Nowe zgłoszenia", fresh.length, "/admin?view=leads", Inbox],
    ["W realizacji", active, "/admin?view=projects&stage=active", FolderKanban],
    ["Do wyceny", estimates, "/admin?view=projects&stage=estimate", Receipt],
    ["Do zapłaty", balance, "/admin/finanse", Wallet],
  ] as const;
  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(([label, count, url, Icon]) => (
          <Link
            className={box + " hover:border-primary/60"}
            key={label}
            href={url}
          >
            <Icon className="mb-4 size-5 text-primary" />
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 break-words text-xl font-semibold tabular-nums">
              {count}
            </p>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline"><Link href="/admin/nuna"><Sparkles/>Nuna AI</Link></Button>
        <Button asChild>
          <Link href="/admin?view=clients&new=1">
            <UserPlus />
            Dodaj klienta
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin?view=projects&new=1">
            <FolderPlus />
            Nowy projekt
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/kalendarz">
            <CalendarDays />
            Terminy i wyceny
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <section className={box}>
          <Link
            className="mb-4 flex items-center justify-between font-semibold"
            href="/admin/kalendarz"
          >
            Dzisiaj · {datePL(day)}
            <ChevronRight size={16} />
          </Link>
          {today.map((j) => (
            <Link
              href="/admin/kalendarz"
              key={j.id}
              className="flex gap-3 border-t py-3 text-sm"
            >
              <span className="text-primary">
                {j.starts.startsWith(day)
                  ? j.starts.slice(11, 16)
                  : "Kontynuacja"}
              </span>
              <span className="min-w-0 break-words">
                {j.title}
                <span className="block text-muted-foreground">{j.address}</span>
              </span>
              {j.state === "done" && (
                <span className="ml-auto text-emerald-400">Gotowe</span>
              )}
            </Link>
          ))}
          {!today.length && (
            <p className="text-sm text-muted-foreground">
              Na dziś nie masz wpisanych terminów.
            </p>
          )}
        </section>
        <section className={box}>
          <Link
            className="mb-4 flex items-center justify-between font-semibold"
            href="/admin?view=leads"
          >
            Nowe zgłoszenia
            <ChevronRight size={16} />
          </Link>
          {fresh.slice(0, 5).map((l) => (
            <Link
              key={l.id}
              className="flex items-center justify-between gap-2 border-t py-3 text-sm"
              href={"/admin?lead=" + l.id}
            >
              <span className="truncate">
                {l.name} · {l.location}
              </span>
              <ChevronRight size={14} />
            </Link>
          ))}
          {!fresh.length && (
            <p className="text-sm text-muted-foreground">
              Brak nowych zgłoszeń.
            </p>
          )}
        </section>
      </div>
      <PushSettings compact />
    </>
  );
}
function Panel() {
  const params = useSearchParams();
  const view = params.has("lead") ? "leads" : params.get("view") || "home";
  const { user, isLoading, error, login, logout } = useAdminAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [data, setData] = useState<Workspace>();
  const [loading, setLoading] = useState(true);
  const [failed, fail] = useState(false);
  const version = useRef(0);
  const refresh = useCallback(
    async (strict = false) => {
      if (!user) return;
      const key = ++version.current;
      setLoading(true);
      fail(false);
      try {
        const [l, s, clients, projects, jobs, orders] = await Promise.all([
          getLeads(),
          getAdminServices(),
          rows<Workspace["clients"][number]>("mpe_clients"),
          rows<Workspace["projects"][number]>("mpe_projects"),
          rows<Workspace["jobs"][number]>("mpe_jobs"),
          rows<Workspace["orders"][number]>(
            "mpe_orders",
            "id,paid,total,currency",
          ),
        ]);
        if (key !== version.current) return;
        setLeads(l);
        setServices(s || []);
        setData({ clients, projects, jobs, orders });
      } catch (e) {
        if (key === version.current) fail(true);
        if (strict) throw e;
      } finally {
        if (key === version.current) setLoading(false);
      }
    },
    [user],
  );
  const after = useCallback(() => refresh(true), [refresh]);
  useEffect(() => {
    if (user) void refresh();
    else {
      setData(undefined);
      setLeads([]);
      setServices([]);
    }
    return () => {
      version.current++;
    };
  }, [user, refresh]);
  if (isLoading && !user) return <p className="p-8">Sprawdzam dostęp…</p>;
  if (!user)
    return (
      <LoginForm onLogin={login} error={error ?? ""} isLoading={isLoading} />
    );
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AdminHeader refresh={refresh} onLogout={logout} />
      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-7">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">
            {titles[view] || "Pulpit"}
          </h1>
          <Button
            variant="outline"
            aria-label="Odśwież"
            disabled={loading}
            onClick={() => void refresh()}
          >
            <RefreshCw className={loading ? "animate-spin" : ""} />
          </Button>
        </div>
        {(view === "clients" || view === "leads") && (
          <div className="flex gap-2">
            {[
              ["clients", "Baza klientów"],
              ["leads", "Zgłoszenia"],
            ].map(([id, label]) => (
              <Button
                asChild
                key={id}
                variant={view === id ? "default" : "outline"}
              >
                <Link href={"/admin?view=" + id}>{label}</Link>
              </Button>
            ))}
          </div>
        )}
        {failed && (
          <p role="alert" className="text-red-400">
            Nie udało się odświeżyć danych. Spróbuj ponownie.
          </p>
        )}
        {view === "more" ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              {tools.map(([label, url, Icon]) => (
                <Link
                  className={
                    box + " flex items-center gap-3 hover:border-primary/60"
                  }
                  key={url}
                  href={url}
                >
                  <Icon className="size-5 text-primary" />
                  {label}
                  <ChevronRight className="ml-auto size-4" />
                </Link>
              ))}
            </div>
            <PushSettings />
          </>
        ) : !data ? (
          loading && <p>Wczytywanie…</p>
        ) : view === "leads" ? (
          <LeadList
            leads={leads}
            onMutation={after}
            onStatusChange={updateLeadStatus}
          />
        ) : view === "services" ? (
          <ServiceManager services={services} onMutation={after} />
        ) : view === "clients" || view === "projects" ? (
          <Records
            key={params.toString()}
            data={data}
            leads={leads}
            refresh={after}
          />
        ) : (
          <Dashboard data={data} leads={leads} />
        )}
      </main>
    </div>
  );
}
export default function AdminPage() {
  return (
    <Suspense fallback={<p>Wczytywanie…</p>}>
      <Panel />
    </Suspense>
  );
}
