"use client";

import {SearchConsole} from "@/components/admin/SearchConsole";
import { RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { AdminHeader } from "@/components/admin/AdminHeader";
import {Business} from "@/components/admin/analytics/Business";
import { AnalyticsDashboard } from "@/components/admin/analytics/AnalyticsDashboard";
import { LoginForm } from "@/components/admin/LoginForm";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import {
  getAnalyticsSummary,
  type AnalyticsSummary,
} from "@/lib/supabase/analytics-queries";

const RANGES = [7, 30, 90] as const;

export default function AdminAnalyticsPage() {
  const { user, isLoading, error, login, logout } = useAdminAuth();
  const [rangeDays, setRangeDays] = useState<number>(30);
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const controller = new AbortController();

    (async () => {
      try {
        const data = await getAnalyticsSummary(rangeDays, controller.signal);
        if (!active) return;
        setSummary(data);
        setLoadError(null);
      } catch (err) {
        if (!active || controller.signal.aborted) return;
        if (active) setLoadError("Nie udało się pobrać danych analitycznych. Odśwież panel.");
      } finally {
        if (active) setIsFetching(false);
      }
    })();

    return () => {
      active = false;
      controller.abort();
    };
  }, [user, reloadKey, rangeDays]);

  // Event handler — może synchronicznie ustawić stan ładowania i wywołać refetch.
  const refresh = () => {
    setIsFetching(true);
    setLoadError(null);
    setReloadKey((k) => k + 1);
  };

  if (isLoading && !user)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <RefreshCw className="animate-spin text-yellow-500" />
      </div>
    );

  if (!user)
    return <LoginForm onLogin={login} error={error ?? ""} isLoading={isLoading} />;

  return (
    <div className="min-h-screen bg-zinc-950">
      <AdminHeader onLogout={logout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-2xl font-semibold text-foreground">Analityka MPE</h2><p className="mt-1 text-sm text-muted-foreground">Ruch, zapytania i obsługa klientów</p></div>
          <div className="flex items-center gap-2">
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="text-white/70">
                Zgłoszenia
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={refresh}
              disabled={isFetching}
            >
              <RefreshCw
                className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
              />
              <span className="ml-2 text-xs">Odśwież</span>
            </Button>
          </div>
        </div>

        <div className="mb-5 flex gap-2 rounded-xl border border-border bg-card p-1.5 w-fit">
          {RANGES.map(days => <Button key={days} size="sm" variant={rangeDays===days?"default":"ghost"} onClick={()=>{if(rangeDays!==days){setSummary(null);setLoadError(null);setIsFetching(true);setRangeDays(days);}}}>{days} dni</Button>)}
        </div>
        {loadError && (
          <p className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {loadError}
          </p>
        )}

        <SearchConsole days={rangeDays}/>
        <Business key={rangeDays+"-"+reloadKey} days={rangeDays}/>
        {summary ? (
          <AnalyticsDashboard summary={summary} />
        ) : (
          !loadError && (
            <div className="flex items-center justify-center py-20">
              <RefreshCw className="animate-spin text-yellow-500" />
            </div>
          )
        )}
      </main>
    </div>
  );
}
