"use client";

import { RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { AdminHeader } from "@/components/admin/AdminHeader";
import { AnalyticsDashboard } from "@/components/admin/analytics/AnalyticsDashboard";
import { LoginForm } from "@/components/admin/LoginForm";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import {
  getAnalyticsSummary,
  type AnalyticsSummary,
} from "@/lib/supabase/analytics-queries";

const RANGE_DAYS = 30;

export default function AdminAnalyticsPage() {
  const { user, isLoading, error, login, logout } = useAdminAuth();
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!user) return;
    let active = true;

    (async () => {
      try {
        const data = await getAnalyticsSummary(RANGE_DAYS);
        if (!active) return;
        setSummary(data);
        setLoadError(null);
      } catch (err) {
        console.error("Błąd ładowania analityki:", err);
        if (active) setLoadError("Nie udało się pobrać danych analitycznych.");
      } finally {
        if (active) setIsFetching(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [user, reloadKey]);

  // Event handler — może synchronicznie ustawić stan ładowania i wywołać refetch.
  const refresh = () => {
    setIsFetching(true);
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

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-foreground">Analityka</h2>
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

        {loadError && (
          <p className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {loadError}
          </p>
        )}

        {summary ? (
          <AnalyticsDashboard summary={summary} rangeDays={RANGE_DAYS} />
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
