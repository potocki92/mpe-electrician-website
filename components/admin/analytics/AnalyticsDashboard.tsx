"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { AnalyticsSummary, CountDatum } from "@/lib/supabase/analytics-queries";

const PIE_COLORS = ["#eab308", "#3b82f6", "#22c55e", "#ef4444", "#a855f7"];

/** Pojedyncza karta z metryką liczbową. */
const StatCard = ({ label, value }: { label: string; value: number }) => (
  <div className="rounded-xl border border-white/5 bg-card/60 p-4">
    <p className="text-xs uppercase tracking-wide text-muted-foreground">
      {label}
    </p>
    <p className="mt-1 text-2xl font-bold text-foreground">
      {value.toLocaleString("pl-PL")}
    </p>
  </div>
);

/** Sekcja z tytułem opakowująca wykres. */
const ChartSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-xl border border-white/5 bg-card/60 p-4">
    <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
    <div className="h-64 w-full">{children}</div>
  </div>
);

/** Prosta lista rankingowa dla danych bez dedykowanego wykresu. */
const RankedList = ({ data }: { data: CountDatum[] }) => (
  <ul className="h-64 space-y-2 overflow-y-auto pr-1">
    {data.length === 0 && (
      <li className="text-sm text-muted-foreground">Brak danych</li>
    )}
    {data.map((d) => (
      <li
        key={d.label}
        className="flex items-center justify-between gap-2 text-sm"
      >
        <span className="truncate text-foreground">{d.label}</span>
        <span className="shrink-0 font-mono text-muted-foreground">
          {d.value}
        </span>
      </li>
    ))}
  </ul>
);

interface AnalyticsDashboardProps {
  summary: AnalyticsSummary;
  rangeDays: number;
}

/**
 * Wizualizuje zagregowane dane analityczne (Recharts).
 *
 * @param summary - Agregaty z `getAnalyticsSummary`.
 * @param rangeDays - Zakres dni, którego dotyczą dane (do etykiety).
 */
export const AnalyticsDashboard = ({
  summary,
  rangeDays,
}: AnalyticsDashboardProps) => {
  return (
    <div className="space-y-6">
      <p className="text-xs text-muted-foreground">
        Dane z ostatnich {rangeDays} dni
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Zdarzenia" value={summary.totalEvents} />
        <StatCard label="Odsłony" value={summary.pageViews} />
        <StatCard label="Unikalne strony" value={summary.uniquePages} />
        <StatCard
          label="Leady"
          value={
            summary.funnel.find((f) => f.label === "contact_form_success")
              ?.value ?? 0
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartSection title="Odsłony dziennie">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={summary.viewsPerDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#a1a1aa" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#a1a1aa" }} />
              <Tooltip
                contentStyle={{
                  background: "#18181b",
                  border: "1px solid #ffffff15",
                  borderRadius: 8,
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#eab308"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartSection>

        <ChartSection title="Lejek konwersji">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={summary.funnel}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#a1a1aa" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#a1a1aa" }} />
              <Tooltip
                cursor={{ fill: "#ffffff08" }}
                contentStyle={{
                  background: "#18181b",
                  border: "1px solid #ffffff15",
                  borderRadius: 8,
                }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {summary.funnel.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartSection>

        <ChartSection title="Urządzenia">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={summary.deviceSplit} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: "#a1a1aa" }} />
              <YAxis
                type="category"
                dataKey="label"
                width={70}
                tick={{ fontSize: 11, fill: "#a1a1aa" }}
              />
              <Tooltip
                cursor={{ fill: "#ffffff08" }}
                contentStyle={{
                  background: "#18181b",
                  border: "1px solid #ffffff15",
                  borderRadius: 8,
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {summary.deviceSplit.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartSection>

        <ChartSection title="Top strony">
          <RankedList data={summary.topPages} />
        </ChartSection>

        <ChartSection title="Kraje">
          <RankedList data={summary.countries} />
        </ChartSection>
      </div>
    </div>
  );
};
