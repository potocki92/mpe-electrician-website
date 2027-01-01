export type Report = {
  refreshed: string;
  leads: number;
  clients: number;
  accepted_quotes: number;
  overdue: number;
  projects: {
    code: string;
    stage: string;
    total: number;
    points: number;
    done: number;
    fixes: number;
    decision: string | null;
  }[];
  finances: {
    currency: string;
    received: number;
    expenses: number;
    due: number;
    late: number;
  }[];
  agenda: { starts: string; ends: string; kind: string; code: string | null }[];
  shopping: { code: string; unit: string; qty: number; cost: number }[];
};
export const amount = (n: number, c = "PLN") =>
  (n / 100).toLocaleString("pl-PL", { style: "currency", currency: c });
export function briefing(r: Report) {
  const alerts: string[] = [];
  const active = r.projects.filter((p) => p.stage === "active").length;
  const cost = r.shopping.reduce((n, x) => n + x.cost, 0);
  if (r.leads) alerts.push("Nowe zgłoszenia · " + r.leads);
  if (r.overdue) alerts.push("Niezamknięte terminy po czasie · " + r.overdue);
  if (r.shopping.length)
    alerts.push(
      "Braki w magazynie · " + r.shopping.length + " poz. · " + amount(cost),
    );
  for (const f of r.finances)
    if (f.late)
      alerts.push("Płatności po terminie · " + amount(f.late, f.currency));
  for (const p of r.projects) {
    if (p.fixes) alerts.push("Projekt " + p.code + " · do poprawy " + p.fixes);
    if (p.decision === "changes")
      alerts.push("Projekt " + p.code + " · klient zgłosił poprawki");
  }
  const agenda = r.agenda.map((a) =>
    [
      a.starts.slice(0, 16).replace("T", " "),
      "–",
      a.ends.slice(0, 16).replace("T", " "),
      a.kind === "visit" ? "Wizyta" : "Etap " + a.code,
    ].join(" "),
  );
  const projects = r.projects.map(
    (p) =>
      "Projekt " +
      p.code +
      " · " +
      p.points +
      " pkt · " +
      (p.total - p.points) +
      " tras · wykonano " +
      p.done +
      "/" +
      p.total +
      (p.decision === "approved" ? " · zaakceptowana wersja klienta" : ""),
  );
  const money = r.finances.map(
    (f) =>
      "Wpływy " +
      amount(f.received, f.currency) +
      ", wydatki " +
      amount(f.expenses, f.currency) +
      ", saldo " +
      amount(f.received - f.expenses, f.currency) +
      ", należności ogółem " +
      amount(f.due, f.currency),
  );
  const text = [
    "MPE · " + r.refreshed.slice(0, 16).replace("T", " ") + " · czas polski",
    "Klienci " +
      r.clients +
      " · aktywne projekty " +
      active +
      " · przyjęte wyceny " +
      r.accepted_quotes,
    "Przepływy od początku miesiąca",
    ...money,
    "Wymaga uwagi",
    ...(alerts.length ? alerts : ["Brak alertów"]),
    "Najbliższe 7 dni",
    ...agenda,
    ...projects,
    ...r.shopping.map(
      (s) =>
        "Brak " +
        s.code +
        " · " +
        s.qty / 100 +
        " " +
        s.unit +
        " · " +
        amount(s.cost),
    ),
  ].join("\n");
  return { active, alerts, cost, agenda, projects, text };
}
