import {
  type Entry,
  type Order,
  type Currency,
  summary,
  categories,
  shift,
} from "./finance";
export type Session = {
  id: string;
  order_id: string;
  started: string;
  stopped: string | null;
};
export type Report = {
  period: string;
  currency: Currency;
  rows: [string, string][];
};
export const duration = (ms: number) => {
  const n = Math.floor(Math.max(0, ms) / 1000);
  return [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
};
const zone = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Warsaw",
  hour: "2-digit",
  hourCycle: "h23",
});
function midnight(p: string) {
  const t = Date.parse(p + (p.length === 4 ? "-01" : "") + "-01T00:00:00Z");
  return t - Number(zone.format(t)) * 3600000;
}
export function timeIn(s: Session, period: string) {
  if (!s.stopped) return 0;
  const from = Date.parse(s.started),
    to = Date.parse(s.stopped);
  if (!period) return to - from;
  return Math.max(
    0,
    Math.min(midnight(shift(period, 1)), to) - Math.max(midnight(period), from),
  );
}
export function rate(result: number, ms: number) {
  return ms > 0 ? Math.round((result * 3600000) / ms) : null;
}
export function report(
  orders: Order[],
  entries: Entry[],
  sessions: Session[],
  period: string,
  currency: Currency,
): Report {
  const amounts = summary(entries, currency, period);
  const fmt = (n: number) =>
    (n / 100).toLocaleString("pl-PL", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) +
    " " +
    currency;
  const rows: Report["rows"] = [
    ["Wpływy", fmt(amounts.received)],
    ["Wydatki", fmt(amounts.cost)],
    ["Wynik przed podatkiem", fmt(amounts.profit)],
  ];
  for (const k of Object.keys(categories) as (keyof typeof categories)[])
    rows.push([categories[k], fmt(amounts.sums[k])]);
  const details: Report["rows"] = [];
  let time = 0;
  for (const o of orders.filter((o) => o.currency === currency)) {
    const ms = sessions
      .filter((s) => s.order_id === o.id)
      .reduce((a, s) => a + timeIn(s, period), 0);
    const m = summary(
      entries.filter((e) => e.order_id === o.id),
      currency,
      period,
    );
    if (!ms && !m.received && !m.cost) continue;
    time += ms;
    details.push([o.title, duration(ms) + "   /   " + fmt(m.profit)]);
  }
  rows.push(["Czas pracy • zakończone sesje", duration(time)]);
  const perHour = rate(amounts.profit, time);
  rows.push(
    ["Wynik za godzinę", perHour === null ? "-" : fmt(perHour)],
    ["Zlecenia • bez kosztów ogólnych", "Czas   /   wynik"],
    ...details,
  );
  return { period, currency, rows };
}
