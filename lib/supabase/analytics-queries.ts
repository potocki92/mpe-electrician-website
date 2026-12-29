import { createClient } from "./client";
import { analyticsWindow, buildAnalyticsSummary, type AnalyticsRow, type AnalyticsSummary, type LeadRow } from "@/lib/analytics/core/summary";

export type { AnalyticsSummary, CountDatum } from "@/lib/analytics/core/summary";

const MAX_ROWS = 20000;
const BATCH = 500;

/** Owner's auth and RLS still govern all reads. Fetch a fixed time window and paginate stably. */
export async function getAnalyticsSummary(days = 30, signal?: AbortSignal): Promise<AnalyticsSummary> {
  const supabase = createClient();
  const range = analyticsWindow(days, new Date());
  const from = new Date(range.previousStart).toISOString();
  const to = new Date(range.end).toISOString();

  async function fetchRows<T>(table: "analytics_events" | "leads", columns: string) {
    const rows: T[] = [];
    let truncated = false;
    for (let offset = 0; offset < MAX_ROWS; offset += BATCH) {
      signal?.throwIfAborted();
      const query = supabase.from(table).select(columns, offset === 0 ? { count: "exact" } : {})
        .gte("created_at", from).lt("created_at", to).order("created_at", { ascending: false }).order("id").range(offset, offset + BATCH - 1);
      const { data, error, count } = await (signal ? query.abortSignal(signal) : query);
      if (error) throw error;
      if (offset === 0) truncated = (count ?? 0) > MAX_ROWS;
      const batch = (data ?? []) as unknown as T[];
      rows.push(...batch);
      if (batch.length < BATCH) break;
    }
    return { rows, truncated };
  }

  const catalogQuery = supabase.from("services").select("id,title");
  const [events, leads, catalog] = await Promise.all([
    fetchRows<AnalyticsRow>("analytics_events", "id,event_type,page,device,country,city,region,session_id,created_at"),
    fetchRows<LeadRow>("leads", "id,created_at,status,deleted_at,service_type,location,client_type"),
    signal ? catalogQuery.abortSignal(signal) : catalogQuery,
  ]);
  if (catalog.error) throw catalog.error;
  const names = new Map<string, string>((catalog.data ?? []).map(row => [row.id, row.title]));
  return buildAnalyticsSummary(events.rows, leads.rows, names, range, events.truncated || leads.truncated);
}
