import { createClient } from "./client";

/** Pojedynczy wiersz z tabeli `analytics_events`. */
interface AnalyticsRow {
  event_type: string;
  page: string | null;
  device: string | null;
  country: string | null;
  created_at: string;
}

/** Para etykieta–wartość używana w wykresach. */
export interface CountDatum {
  label: string;
  value: number;
}

/** Zagregowane dane analityczne dla dashboardu admina. */
export interface AnalyticsSummary {
  totalEvents: number;
  pageViews: number;
  uniquePages: number;
  deviceSplit: CountDatum[];
  topPages: CountDatum[];
  countries: CountDatum[];
  viewsPerDay: CountDatum[];
  /** Lejek: page_view → cta_click → form_submit → contact_form_success. */
  funnel: CountDatum[];
}

/** Zlicza wystąpienia i zwraca posortowane malejąco pary etykieta–wartość. */
const tally = (
  values: (string | null | undefined)[],
  limit?: number,
): CountDatum[] => {
  const counts = new Map<string, number>();

  for (const raw of values) {
    const label = raw && raw.trim() ? raw : "unknown";
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }

  const sorted = [...counts.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  return limit ? sorted.slice(0, limit) : sorted;
};

/**
 * Pobiera i agreguje zdarzenia analityczne z ostatnich `days` dni.
 *
 * Agregacja odbywa się po stronie klienta (Supabase JS bez RPC), dlatego zakres
 * jest ograniczony datą i twardym limitem wierszy, by chronić wydajność.
 *
 * @param days - Liczba dni wstecz do uwzględnienia (domyślnie 30).
 * @returns Zestaw agregatów gotowy do wyświetlenia na wykresach.
 */
export const getAnalyticsSummary = async (
  days = 30,
): Promise<AnalyticsSummary> => {
  const supabase = createClient();
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from("analytics_events")
    .select("event_type, page, device, country, created_at")
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(10000);

  if (error) throw error;

  const rows = (data ?? []) as AnalyticsRow[];
  const pageViews = rows.filter((r) => r.event_type === "page_view");

  // Seria dzienna odsłon (YYYY-MM-DD, rosnąco).
  const perDay = new Map<string, number>();
  for (const r of pageViews) {
    const day = r.created_at.slice(0, 10);
    perDay.set(day, (perDay.get(day) ?? 0) + 1);
  }
  const viewsPerDay = [...perDay.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => a.label.localeCompare(b.label));

  const funnelOrder = [
    "page_view",
    "cta_click",
    "form_submit",
    "contact_form_success",
  ];
  const funnel = funnelOrder.map((event) => ({
    label: event,
    value: rows.filter((r) => r.event_type === event).length,
  }));

  return {
    totalEvents: rows.length,
    pageViews: pageViews.length,
    uniquePages: new Set(pageViews.map((r) => r.page ?? "unknown")).size,
    deviceSplit: tally(pageViews.map((r) => r.device)),
    topPages: tally(
      pageViews.map((r) => r.page),
      10,
    ),
    countries: tally(
      rows.map((r) => r.country),
      10,
    ),
    viewsPerDay,
    funnel,
  };
};
