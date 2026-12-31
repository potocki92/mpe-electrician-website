"use client";
import { Badge } from "@/components/ui/badge";
import { AdminTabsProps } from "@/types/types";
import { Calculator, Wallet, ShieldCheck, Images, CalendarDays, ChartNoAxesColumn } from "lucide-react";
import Link from "next/link";

export const AdminTabs = <T extends string>({ tabs, activeTab, setActiveTab }: AdminTabsProps<T>) => {
  return <nav aria-label="Sekcje panelu" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-1 rounded-xl border border-border bg-card p-1.5 sm:gap-2">
    {tabs.map(tab => {
      const Icon = tab.icon;
      const active = activeTab === tab.id;
      return <button type="button" key={tab.id} aria-current={active ? "page" : undefined} onClick={() => setActiveTab(tab.id)} className={"flex min-h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary sm:flex-row sm:gap-2 sm:text-sm " + (active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
        <Icon className="size-4 shrink-0" /><span className="truncate">{tab.label}</span>{tab.count !== undefined && <Badge variant="secondary" className="hidden sm:inline-flex">{tab.count}</Badge>}
      </button>;
    })}
    <Link href="/admin/kalendarz" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground sm:flex-row sm:gap-2 sm:text-sm"><CalendarDays className="size-4"/> Kalendarz</Link>
    <Link href="/admin/realizacje" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground sm:flex-row sm:gap-2 sm:text-sm"><Images className="size-4"/> Realizacje</Link>
    <Link href="/admin/analytics" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary sm:flex-row sm:gap-2 sm:text-sm"><ChartNoAxesColumn className="size-4" /> Analityka</Link>
    <Link href="/admin/kalkulator" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground sm:flex-row sm:gap-2 sm:text-sm"><Calculator className="size-4"/> Kalkulator</Link>
    <Link href="/admin/finanse" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground sm:flex-row sm:gap-2 sm:text-sm"><Wallet className="size-4"/> Finanse</Link>
    <Link href="/admin/dostep" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground sm:flex-row sm:gap-2 sm:text-sm"><ShieldCheck className="size-4"/> Dostęp i historia</Link>
  </nav>;
};
