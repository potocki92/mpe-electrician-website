import { createClient } from "./client";

import type { AnalyticsSummary } from "@/lib/analytics/core/summary";

export type { AnalyticsSummary, CountDatum } from "@/lib/analytics/core/summary";

const ranks = ["deviceSplit", "topPages", "countries", "cities", "services", "locations", "clientTypes", "statusSplit", "actions"] as const;
const isRecord = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
const isCount = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
const isDate = (value: unknown): value is string => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
const isTotals = (value: unknown) => isRecord(value) && ["pageViews", "sessions", "leads", "totalEvents"].every(key => isCount(value[key]));
const isRank = (value: unknown) => Array.isArray(value) && value.length <= 10 && value.every(row => isRecord(row) && typeof row.label === "string" && isCount(row.value));

/** Reject an incomplete/malformed RPC result rather than displaying false zero counts. */
export function isAnalyticsSummary(value: unknown, days: number): value is AnalyticsSummary {
  if (!isRecord(value) || !isTotals(value.metrics) || !isTotals(value.previous) || !isRecord(value.period)) return false;
  const { period, contact } = value;
  if (!isRecord(contact) || !["phone","whatsapp","started","active","completed","scope","details","contact"].every(k=>isCount(contact[k]))) return false;
  if (![period.start, period.end, period.previousStart, period.previousEnd].every(isDate) ||
    typeof period.refreshedAt !== "string" || !Number.isFinite(Date.parse(period.refreshedAt))) return false;
  if (!Array.isArray(value.series) || value.series.length !== days || !value.series.every(row =>
    isRecord(row) && isDate(row.date) && typeof row.label === "string" && isCount(row.views) && isCount(row.leads) && isCount(row.sessions))) return false;
  return ranks.every(key => isRank(value[key])) && isCount(value.totalTrashed) && value.truncated === false;
}

/** One owner-authorized RPC: no raw analytics or lead rows reach the browser. */
export async function getAnalyticsSummary(days = 30, signal?: AbortSignal): Promise<AnalyticsSummary> {
  if (![7, 30, 90].includes(days)) throw new Error("Invalid analytics period");
  signal?.throwIfAborted();
  const query = createClient().rpc("get_admin_analytics_summary", { p_days: days });
  const { data, error } = await (signal ? query.abortSignal(signal) : query);
  if (error) throw error;
  signal?.throwIfAborted();
  if (!isAnalyticsSummary(data, days)) throw new Error("Invalid analytics summary");
  return data;
}
