import { onDay, type Job } from "./work";
import type { Order } from "./finance";

export const stages = {
  estimate: "Do wyceny",
  planned: "Zaplanowany",
  active: "W realizacji",
  done: "Zakończony",
  cancelled: "Anulowany",
};
export type Client = {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};
export type Project = {
  id: string;
  client_id: string;
  lead_id: string | null;
  title: string;
  address: string;
  notes: string;
  stage: keyof typeof stages;
};
export type Workspace = {
  clients: Client[];
  projects: Project[];
  jobs: Job[];
  orders: Pick<Order, "total" | "paid" | "currency">[];
};

export function overview(data: Workspace, day: string) {
  const due = { PLN: 0, EUR: 0 };
  for (const order of data.orders)
    due[order.currency] += order.total - order.paid;
  return {
    due,
    today: data.jobs
      .filter((j) => onDay(j, day))
      .sort((a, b) => a.starts.localeCompare(b.starts)),
    active: data.projects.filter((p) => p.stage === "active").length,
    estimates: data.projects.filter((p) => p.stage === "estimate").length,
  };
}
