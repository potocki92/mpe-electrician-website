import type { Product } from "./installation";
export type Project = { id: string; title: string; address: string };
export type Move = {
  id: string;
  project_id: string | null;
  material_id: string;
  delta: number;
  note: string;
  created_at: string;
};
export type Need = {
  project_id: string;
  material_id: string;
  quantity: number;
};
export const states = {
  planned: "Zaplanowane",
  working: "W trakcie",
  done: "Wykonane",
  cancelled: "Anulowane",
};
export type Slot = {
  id: string;
  title: string;
  starts: string;
  ends: string;
  state: string;
};
export type Task = Slot & {
  project_id: string;
  notes: string;
  state: keyof typeof states;
  version: string;
};
export const active = (t: Slot) =>
  t.state === "planned" || t.state === "working";
export function overlaps(a: Slot, b: Slot) {
  return (
    active(a) &&
    active(b) &&
    a.id !== b.id &&
    a.starts.slice(0, 16) < b.ends.slice(0, 16) &&
    b.starts.slice(0, 16) < a.ends.slice(0, 16)
  );
}
export function localTime(now = new Date()) {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const v = (key: string) => parts.find((p) => p.type === key)?.value;
  return (
    v("year") +
    "-" +
    v("month") +
    "-" +
    v("day") +
    "T" +
    v("hour") +
    ":" +
    v("minute")
  );
}
export function balances(products: Product[], moves: Move[], needs: Need[]) {
  const stock = new Map<string, number>(),
    issued = new Map<string, number>();
  for (const m of moves) {
    stock.set(m.material_id, (stock.get(m.material_id) || 0) + m.delta);
    const key = m.material_id + ":" + m.project_id;
    if (m.project_id) issued.set(key, (issued.get(key) || 0) - m.delta);
  }
  return products
    .filter((p) => p.category !== "Robocizna")
    .map((p) => {
      const available = stock.get(p.id) || 0;
      const used = (id: string) => issued.get(p.id + ":" + id) || 0;
      const lines = needs
        .filter((n) => n.material_id === p.id)
        .map((n) => ({
          ...n,
          left: Math.max(0, n.quantity - used(n.project_id)),
        }));
      const required = lines.reduce((acc, n) => acc + n.left, 0);
      const buy = Math.max(0, required - available);
      return {
        p,
        available,
        used,
        lines,
        required,
        buy,
        cost: Math.round((buy * p.purchase) / 100),
      };
    });
}
