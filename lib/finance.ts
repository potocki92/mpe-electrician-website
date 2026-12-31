export const categories = {
  advance: "Zaliczka",
  payment: "Wpłata",
  materials: "Materiały",
  fuel: "Paliwo",
  tools: "Narzędzia",
  other: "Inne koszty",
} as const;
export type Kind = keyof typeof categories;
export type Currency = "PLN" | "EUR";
export type Order = {
  id: string;
  title: string;
  deadline: string;
  job_id: string | null;
  currency: Currency;
  total: number;
  paid: number;
};
export type Entry = {
  id: string;
  category: Kind;
  order_id: string | null;
  amount: number;
  booked: string;
  currency: Currency;
  note: string;
  voided: boolean;
};
export const income = (k: Kind) => k === "advance" || k === "payment";
export function cents(raw: string) {
  const m = /^(\d{1,9})(?:[,.](\d{1,2}))?$/.exec(
    raw.trim().replace(/[ \u00a0]/g, ""),
  );
  return m ? Number(m[1]) * 100 + Number((m[2] || "").padEnd(2, "0")) : 0;
}
export function summary(entries: Entry[], currency: Currency, period = "") {
  let received = 0,
    cost = 0;
  const sums: Record<Kind, number> = {
    advance: 0,
    payment: 0,
    materials: 0,
    fuel: 0,
    tools: 0,
    other: 0,
  };
  for (const e of entries) {
    if (e.voided || e.currency !== currency || !e.booked.startsWith(period))
      continue;
    sums[e.category] += e.amount;
    if (income(e.category)) received += e.amount;
    else cost += e.amount;
  }
  return { received, cost, profit: received - cost, sums };
}
export function status(o: Order, today: string) {
  return o.paid === o.total
    ? "Opłacone"
    : o.deadline < today
      ? "Po terminie"
      : o.paid
        ? "Częściowo"
        : "Do zapłaty";
}
export function shift(period: string, offset: number) {
  const [year, month] = period.split("-").map(Number);
  return month
    ? new Date(Date.UTC(year, month - 1 + offset, 1)).toISOString().slice(0, 7)
    : String(year + offset);
}
