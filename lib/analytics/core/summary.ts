/** Reference aggregation and shared response contract. Production uses get_admin_analytics_summary in Postgres; retain this pure implementation for parity tests. */
export interface AnalyticsRow { flow_id?: string | null; id: string; event_type: string; page: string | null; device: string | null; country: string | null; city: string | null; region: string | null; session_id: string | null; created_at: string; }
export interface LeadRow { id: string; created_at: string; status: string | null; deleted_at: string | null; service_type: string[] | null; location: string | null; client_type: string | null; }
export interface CountDatum { label: string; value: number; }
interface Totals { pageViews: number; sessions: number; leads: number; totalEvents: number; }
export interface AnalyticsSummary {
  metrics: Totals;
  previous: Totals;
  period: { start: string; end: string; previousStart: string; previousEnd: string; refreshedAt: string };
  series: { date: string; label: string; views: number; leads: number; sessions: number }[];
  deviceSplit: CountDatum[];
  topPages: CountDatum[];
  countries: CountDatum[];
  cities: CountDatum[];
  services: CountDatum[];
  locations: CountDatum[];
  clientTypes: CountDatum[];
  statusSplit: CountDatum[];
  contact: {phone:number;whatsapp:number;started:number;active:number;completed:number;scope:number;details:number;contact:number};
  actions: CountDatum[];
  totalTrashed: number;
  truncated: boolean;
}

const TIMEZONE = "Europe/Warsaw";
const dateFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" });
const offsetFormatter = new Intl.DateTimeFormat("en-GB", { timeZone: TIMEZONE, hour: "2-digit", hourCycle: "h23" });
function dateKey(date: string | Date) {
  const parts = dateFormatter.formatToParts(new Date(date));
  const get = (type: string) => parts.find(part => part.type === type)?.value;
  return get("year") + "-" + get("month") + "-" + get("day");
}
function shift(day: string, n: number) {
  const date = new Date(day + "T12:00:00Z");
  date.setUTCDate(date.getUTCDate() + n);
  return date.toISOString().slice(0, 10);
}
/** At UTC midnight Warsaw's offset is always +1 or +2; DST changes later. */
function midnight(day: string) {
  const d = new Date(day + "T00:00:00Z");
  const hour = Number(offsetFormatter.formatToParts(d).find(part => part.type === "hour")?.value);
  return d.getTime() - hour * 3600000;
}
export function analyticsWindow(days: number, now: Date) {
  if (![7, 30, 90].includes(days) || !Number.isFinite(now.getTime())) throw new Error("Invalid analytics period");
  const today = dateKey(now);
  const startDay = shift(today, 1 - days);
  const prevStartDay = shift(startDay, -days);
  const prevLastDay = shift(startDay, -1);
  const start = midnight(startDay);
  const end = now.getTime();
  const previousStart = midnight(prevStartDay);
  // Compare the same elapsed part of the last day, clamped for 23/25-hour DST days.
  const previousEnd = Math.min(start, midnight(prevLastDay) + Math.max(0, end - midnight(today)));
  return { days, today, startDay, prevStartDay, prevLastDay, start, end, previousStart, previousEnd };
}
const unknown = "Nieznane";
function tally(values: (string | null | undefined)[], limit = 10) {
  const counts = new Map<string, number>();
  for (const raw of values) {
    const value = raw?.trim();
    const label = !value || value.toLowerCase() === "unknown" ? unknown : value;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return Array.from(counts, ([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value || a.label.localeCompare(b.label, "pl")).slice(0, limit);
}
const isPublicEvent = (row: AnalyticsRow) => row.event_type !== "admin_auth" && !(row.page === "/admin" || row.page?.startsWith("/admin/"));
const knownStatuses: Record<string, string> = { new: "Nowe", pending: "Oczekujące", contacted: "W kontakcie", completed: "Zakończone", rejected: "Odrzucone", archived: "Archiwum" };
const isKnownSession = (id: string | null): id is string => !!id && id !== "anonymous";
function totals(events: AnalyticsRow[], leads: LeadRow[]): Totals {
  const views = events.filter(e => e.event_type === "page_view");
  return { pageViews: views.length, sessions: new Set(views.map(e => e.session_id).filter(isKnownSession)).size, leads: leads.length, totalEvents: events.length };
}
function inRange(row: { created_at: string }, start: number, end: number) {
  const t = Date.parse(row.created_at);
  return t >= start && t < end;
}
function uniqueById<T extends { id: string }>(rows: readonly T[]): T[] {
  return [...new Map(rows.map(row => [row.id, row])).values()];
}

export function buildAnalyticsSummary(
  rawEvents: readonly AnalyticsRow[], rawLeads: readonly LeadRow[], serviceNames: ReadonlyMap<string, string>,
  range: ReturnType<typeof analyticsWindow>, truncated = false,
): AnalyticsSummary {
  const publicEvents = uniqueById(rawEvents).filter(isPublicEvent);
  const uniqueLeads = uniqueById(rawLeads);
  const events = publicEvents.filter(row => inRange(row, range.start, range.end));
  const previousEvents = publicEvents.filter(row => inRange(row, range.previousStart, range.previousEnd));
  const leads = uniqueLeads.filter(row => !row.deleted_at && inRange(row, range.start, range.end));
  const previousLeads = uniqueLeads.filter(row => !row.deleted_at && inRange(row, range.previousStart, range.previousEnd));
  const views = events.filter(row => row.event_type === "page_view");
  const daily = new Map<string, { views: number; leads: number; sessions: Set<string> }>();
  for (let i = 0; i < range.days; i++) daily.set(shift(range.startDay, i), { views: 0, leads: 0, sessions: new Set() });
  for (const row of views) {
    const d = daily.get(dateKey(row.created_at));
    if (d) { d.views++; if (isKnownSession(row.session_id)) d.sessions.add(row.session_id); }
  }
  for (const row of leads) { const d = daily.get(dateKey(row.created_at)); if (d) d.leads++; }
  const statusCounts = new Map(Object.values(knownStatuses).map(label => [label, 0]));
  for (const lead of leads) {
    const label = knownStatuses[lead.status ?? ""] ?? "Inny status";
    statusCounts.set(label, (statusCounts.get(label) ?? 0) + 1);
  }
  const count = (event: string) => events.filter(row => row.event_type === event).length;
  const contact={phone:count("phone_click"),whatsapp:count("whatsapp_click"),started:0,active:0,completed:0,scope:0,details:0,contact:0};
  const flows=new Map<string,{started:boolean;last:number;completed:boolean;stage:number}>();
  for(const row of events){
    const stage=["form_started","form_details","form_contact","form_completed"].indexOf(row.event_type);
    if(!row.flow_id || stage<0) continue;
    const flow=flows.get(row.flow_id)??{started:false,last:0,completed:false,stage:0};
    flow.started ||= stage===0;
    flow.completed ||= stage===3;
    flow.stage=Math.max(flow.stage,stage);
    flow.last=Math.max(flow.last,Date.parse(row.created_at));
    flows.set(row.flow_id,flow);
  }
  for(const flow of flows.values()){
    if(!flow.started) continue;
    contact.started++;
    if(flow.completed) contact.completed++;
    else if(range.end-flow.last<1800000) contact.active++;
    else contact[(["scope","details","contact"] as const)[flow.stage]]++;
  }
  return {
    contact,
    metrics: totals(events, leads), previous: totals(previousEvents, previousLeads),
    period: { start: range.startDay, end: range.today, previousStart: range.prevStartDay, previousEnd: range.prevLastDay, refreshedAt: new Date(range.end).toISOString() },
    series: [...daily].map(([date, d]) => ({ date, label: date.slice(8, 10) + "." + date.slice(5, 7), views: d.views, leads: d.leads, sessions: d.sessions.size })),
    deviceSplit: tally(views.map(row => row.device === "mobile" ? "Ekran mobilny" : row.device === "desktop" ? "Ekran desktopowy" : row.device)),
    topPages: tally(views.map(row => row.page === "/" ? "Strona główna" : row.page === "/polityka-prywatnosci" ? "Polityka prywatności" : row.page)),
    countries: tally(views.map(row => row.country)),
    cities: tally(views.map(row => row.city)),
    services: tally(leads.flatMap(row => [...new Set(row.service_type ?? [])].map(id => serviceNames.get(id) ?? "Usługa nieznana"))),
    locations: tally(leads.map(row => row.location)),
    clientTypes: tally(leads.map(row => row.client_type === "private" ? "Klient indywidualny" : row.client_type === "business" ? "Firma" : row.client_type)),
    statusSplit: [...statusCounts].map(([label, value]) => ({ label, value })),
    actions: [
      { label: "Odsłony", value: views.length },
      { label: "Kliknięcia CTA", value: count("cta_click") },
      { label: "Otwarcia formularza mobilnego", value: count("drawer_open") },
      { label: "Próby wysłania formularza", value: count("form_submit") },
      { label: "Potwierdzenia formularza (pomocnicze)", value: count("contact_form_success") },
      { label: "Zgłoszenia zapisane w bazie", value: leads.length },
    ],
    totalTrashed: uniqueLeads.filter(row => !!row.deleted_at && inRange(row, range.start, range.end)).length,
    truncated,
  };
}
