"use client";
import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { type Product, units, groups } from "@/lib/installation";
import { decimal, money, period, type Job } from "@/lib/work";
import { quantities } from "@/lib/plan";
import {
  balances,
  localTime,
  overlaps,
  states,
  active,
  type Task,
  type Move,
  type Need,
  type Project,
} from "@/lib/logistics";
import { AdminDrawer } from "./AdminDrawer";
import { Button } from "@/components/ui/button";
const field =
  "block mt-1 w-full min-w-0 max-w-full rounded-xl border bg-background p-3 text-base";
const box = "rounded-2xl border bg-card p-4 space-y-3 min-w-0 break-words";
const tabs = {
  stock: "Magazyn",
  buy: "Zakupy",
  schedule: "Harmonogram",
  history: "Ruchy",
};
type Tab = keyof typeof tabs;
type Data = {
  projects: Project[];
  products: Product[];
  moves: Move[];
  needs: Need[];
  jobs: Job[];
  tasks: Task[];
};
type Panel = "product" | "in" | "out" | "return" | "need" | "task";
const titles = {
  product: "Nowy materiał",
  in: "Przyjęcie dostawy",
  out: "Wydanie z magazynu",
  return: "Zwrot z budowy",
  need: "Zapotrzebowanie projektu",
  task: "Etap prac",
};
const fmt = (n: number) =>
  (n / 100).toLocaleString("pl-PL", { maximumFractionDigits: 2 });
async function all<T>(table: string, order = "id", select = "*") {
  const list: T[] = [];
  for (let i = 0; ; i += 500) {
    let query = createClient().from(table).select(select).order(order);
    if (table === "mpe_requirements") query = query.order("material_id");
    const { data, error } = await query.range(i, i + 499);
    if (error) throw error;
    list.push(...(data as unknown as T[]));
    if (data.length < 500) return list;
  }
}
export function Logistics() {
  const [tab, go] = useState<Tab>("stock");
  const [project, pick] = useState("");
  const [data, set] = useState<Data>();
  const [error, warn] = useState("");
  const [msg, tell] = useState("");
  const [busy, lock] = useState(false);
  const [panel, show] = useState<Panel>();
  const [material, select] = useState("");
  const [target, assign] = useState("");
  const [job, edit] = useState<Task>();
  const [start, from] = useState("");
  const [end, to] = useState("");
  const [state, status] = useState<Task["state"]>("planned");
  const [filter, search] = useState("");
  const [archive, include] = useState(false);
  const [dirty, change] = useState(false);
  const [pending, identify] = useState("");
  const [now, tick] = useState(localTime);
  const [plan, preview] = useState<ReturnType<typeof quantities>>();
  const [suggestion, suggest] = useState<number>();
  async function refresh() {
    const [projects, products, moves, needs, jobs, tasks] = await Promise.all([
      all<Project>("mpe_projects", "id", "id,title,address"),
      all<Product>("mpe_materials"),
      all<Move>("mpe_stock_moves"),
      all<Need>("mpe_requirements", "project_id"),
      all<Job>("mpe_jobs"),
      all<Task>("mpe_schedule"),
    ]);
    set({
      projects: projects.sort((a, b) => a.title.localeCompare(b.title, "pl")),
      products: products.sort((a, b) => a.name.localeCompare(b.name, "pl")),
      moves: moves.sort((a, b) => b.created_at.localeCompare(a.created_at)),
      needs,
      jobs,
      tasks: tasks.sort((a, b) => a.starts.localeCompare(b.starts)),
    });
  }
  function reload() {
    lock(true);
    warn("");
    preview(undefined);
    void refresh()
      .catch(() => warn("Nie udało się odświeżyć danych. Spróbuj ponownie."))
      .finally(() => lock(false));
  }
  useEffect(() => {
    const p = new URLSearchParams(location.search),
      t = p.get("tab");
    if (t && Object.hasOwn(tabs, t)) go(t as Tab);
    pick(p.get("project") || "");
    reload();
    const timer = setInterval(() => tick(localTime()), 60000);
    return () => clearInterval(timer);
  }, []);
  const projects = data?.projects || [];
  const title = (id: string) =>
    projects.find((p) => p.id === id)?.title || "Projekt";
  const rows = balances(
    data?.products || [],
    data?.moves || [],
    data?.needs || [],
  );
  const current = rows.find((r) => r.p.id === material);
  const requirement = current?.lines.find((n) => n.project_id === target);
  const list = rows.filter((r) => r.buy > 0);
  const tasks = (data?.tasks || []).filter(
    (t) => (!project || t.project_id === project) && (archive || active(t)),
  );
  const conflicts = (t: Task) =>
    [...(data?.jobs || []), ...(data?.tasks || [])].filter((x) =>
      overlaps(x, t),
    );
  const clashes =
    panel === "task" && start < end
      ? conflicts({
          id: job?.id || "",
          title: "",
          project_id: target,
          notes: "",
          version: "",
          starts: start,
          ends: end,
          state,
        })
      : [];
  const projectOptions = projects.map((p) => (
    <option key={p.id} value={p.id}>
      {p.title} · {p.address}
    </option>
  ));
  function close() {
    show(undefined);
    change(false);
    warn("");
  }
  function open(type: Panel, id = "", task?: Task, qty?: number) {
    const date = now.slice(0, 10);
    show(type);
    select(id);
    assign(task?.project_id || project);
    edit(task);
    status(task?.state || "planned");
    from(task?.starts.slice(0, 16) || date + "T08:00");
    to(task?.ends.slice(0, 16) || date + "T16:00");
    warn("");
    tell("");
    change(false);
    identify(crypto.randomUUID());
    suggest(qty);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    const read = (k: string) => String(form.get(k) || "").trim();
    const db = createClient();
    lock(true);
    warn("");
    try {
      const qty = decimal(read("qty"));
      if (!panel) return;
      if (
        panel !== "product" &&
        panel !== "task" &&
        (!current ||
          !(qty > 0 && qty <= 10000000) ||
          (["szt.", "pkt", "kpl."].includes(current.p.unit) && qty % 100))
      )
        throw Error(
          "Sprawdź ilość. Sztuki, punkty i komplety podaj w całości.",
        );
      if (panel === "task") {
        if (!target || !read("title") || !(end > start))
          throw Error("Wybierz projekt, nazwij etap i sprawdź kolejność dat.");
        if (
          clashes.length &&
          !confirm("Terminy się nakładają. Zapisać etap mimo to?")
        )
          return;
        const values = {
          project_id: target,
          title: read("title"),
          starts: start,
          ends: end,
          state,
          notes: read("notes"),
          version: crypto.randomUUID(),
        };
        const table = db.from("mpe_schedule");
        const { error, data } = await (
          job
            ? table.update(values).eq("id", job.id).eq("version", job.version)
            : table.insert({ ...values, id: pending })
        )
          .select("id")
          .maybeSingle();
        if (error) throw error;
        if (!data)
          throw Error(
            "Etap został już zmieniony. Zamknij panel i odśwież harmonogram.",
          );
        if (project) pick(target);
      } else if (panel === "product") {
        const purchase = decimal(read("price"));
        if (!read("name") || !(purchase > 0 && purchase <= 100000000))
          throw Error("Podaj nazwę i dodatnią cenę zakupu.");
        const { error } = await db
          .from("mpe_materials")
          .insert({
            id: pending,
            name: read("name"),
            unit: read("unit"),
            category: read("category"),
            purchase,
            margin: 0,
            rate: 0,
          });
        if (error) throw error;
        search("");
      } else if (panel === "need") {
        if (!target) throw Error("Wybierz projekt.");
        const { error } = await db
          .from("mpe_requirements")
          .upsert(
            { material_id: material, project_id: target, quantity: qty },
            { onConflict: "project_id,material_id" },
          );
        if (error) throw error;
        pick(target);
      } else {
        if (panel === "return" && !target) throw Error("Wybierz projekt.");
        const { error } = await db
          .from("mpe_stock_moves")
          .insert({
            id: pending,
            material_id: material,
            project_id: panel === "in" ? null : target || null,
            delta: panel === "out" ? -qty : qty,
            note: read("note"),
          });
        if (error) throw error;
      }
      close();
      tell("Zapisano zmiany.");
      await refresh().catch(() =>
        warn(
          "Zapisano, ale nie udało się pobrać aktualnych danych. Odśwież widok.",
        ),
      );
    } catch (e) {
      const err = e as { code?: string; message?: string };
      warn(
        err.message?.includes("insufficient_stock")
          ? "Brak wystarczającej ilości w magazynie."
          : err.message?.includes("excess_return")
            ? "Zwrot przekracza ilość wydaną na tę budowę."
            : err.code === "23505"
              ? "Pozycja już istnieje. Odśwież dane."
              : e instanceof Error
                ? e.message
                : "Nie potwierdzono zapisu. Sprawdź połączenie i odśwież dane.",
      );
    } finally {
      lock(false);
    }
  }
  async function remove(n: Need) {
    if (!confirm("Usunąć zapotrzebowanie? Historia wydań pozostanie.")) return;
    lock(true);
    try {
      const { error } = await createClient()
        .from("mpe_requirements")
        .delete()
        .eq("material_id", n.material_id)
        .eq("project_id", n.project_id)
        .eq("quantity", n.quantity)
        .select("material_id")
        .single();
      if (error) throw error;
      await refresh();
    } catch {
      warn("Sprawdź połączenie i odśwież dane.");
    } finally {
      lock(false);
    }
  }
  async function readPlan() {
    lock(true);
    warn("");
    try {
      const { data, error } = await createClient()
        .from("mpe_installation_plans")
        .select("floors")
        .eq("project_id", project)
        .maybeSingle();
      if (error) throw error;
      preview(quantities(data?.floors || []));
    } catch {
      warn("Nie można pobrać zestawienia.");
    } finally {
      lock(false);
    }
  }
  const sum = list.reduce((n, r) => n + r.cost, 0);
  const summary =
    list
      .map(
        (r) =>
          r.p.name +
          " · " +
          fmt(r.buy) +
          " " +
          r.p.unit +
          " · " +
          money(r.cost),
      )
      .join("\n") +
    "\nRazem: " +
    money(sum);
  return (
    <main className="mx-auto max-w-5xl space-y-4 px-4 py-6 pb-32">
      <div className="flex items-center justify-between">
        <Link href="/admin?view=projects">← Projekty</Link>
        <Button variant="outline" disabled={busy} onClick={reload}>
          Odśwież
        </Button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {(Object.keys(tabs) as Tab[]).map((k) => (
          <Button
            size="sm"
            key={k}
            variant={tab === k ? "default" : "outline"}
            onClick={() => {
              go(k);
              tell("");
              warn("");
              search("");
              preview(undefined);
            }}
          >
            {tabs[k]}
            {k === "buy" && list.length ? " · " + list.length : ""}
          </Button>
        ))}
      </div>
      <h1 className="text-2xl font-bold">{tabs[tab]}</h1>
      {msg && <p role="status">{msg}</p>}
      {error && !panel && (
        <p role="alert" className="text-orange-500">
          {error}
        </p>
      )}
      {busy && !panel && <p>Odświeżam dane…</p>}
      {data && (
        <>
          {tab !== "buy" && (
            <label className="block text-sm">
              Projekt
              <select
                className={field}
                disabled={busy}
                value={project}
                onChange={(e) => {
                  pick(e.target.value);
                  preview(undefined);
                }}
              >
                <option value="">Wszystkie projekty</option>
                {projectOptions}
              </select>
            </label>
          )}
          {project && tab !== "buy" && (
            <Link
              className="inline-block text-sm text-primary"
              href={"/admin?view=projects&id=" + project}
            >
              Karta projektu →
            </Link>
          )}
          {!projects.length && (
            <p>
              Dodaj inwestycję w zakładce{" "}
              <Link className="underline" href="/admin?view=projects">
                Projekty
              </Link>
              , aby przypisywać materiały i prace.
            </p>
          )}
          {tab === "stock" && (
            <>
              <div className="flex gap-2 flex-wrap">
                <Button onClick={() => open("product")}>+ Materiał</Button>
                <Button variant="outline" asChild>
                  <Link href="/admin/kalkulator">Cennik</Link>
                </Button>
                {project && (
                  <Button variant="outline" disabled={busy} onClick={readPlan}>
                    Zestawienie z planu
                  </Button>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Stan magazynu jest wspólny. Wybierz projekt, aby zobaczyć jego
                zapotrzebowanie i wydania.
              </p>
              {plan && (
                <div className={box}>
                  <h2 className="font-semibold">
                    Zapisany plan · {title(project)}
                  </h2>
                  <p className="text-sm">
                    Wybierz materiał dla każdej pozycji. Zapis zastępuje
                    wymaganą ilość tego materiału w projekcie. Sprawdź
                    przeliczenie punktów na sztuki.
                  </p>
                  {!plan.length && <p>Brak punktów, tras i aparatów.</p>}
                  {plan.map((r) => (
                    <div
                      key={r.key}
                      className="flex flex-wrap justify-between items-center border-t pt-2 gap-2"
                    >
                      <span>
                        {r.name} · {fmt(r.qty)} {r.unit}
                        {r.missing ? " · brak długości: " + r.missing : ""}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!!r.missing || !rows.length}
                        onClick={() =>
                          open(
                            "need",
                            rows.find(
                              (x) =>
                                x.p.name.toLowerCase() ===
                                  r.name.toLowerCase() && x.p.unit === r.unit,
                            )?.p.id || "",
                            undefined,
                            r.qty,
                          )
                        }
                      >
                        Przypisz materiał
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              <input
                type="search"
                className={field}
                value={filter}
                onChange={(e) => search(e.target.value)}
                placeholder="Szukaj materiału lub kategorii"
              />
              {!rows.length && (
                <p>Dodaj materiał i przyjmij pierwszą dostawę.</p>
              )}
              <div className="grid gap-3 md:grid-cols-2">
                {rows
                  .filter((r) =>
                    (r.p.name + " " + r.p.category)
                      .toLowerCase()
                      .includes(filter.toLowerCase()),
                  )
                  .map(({ p, available, lines, used, required, buy }) => {
                    const n = lines.find((n) => n.project_id === project);
                    return (
                      <article className={box} key={p.id}>
                        <div className="flex justify-between gap-2">
                          <h2 className="font-semibold">{p.name}</h2>
                          <strong className="shrink-0">
                            {fmt(available)} {p.unit}
                          </strong>
                        </div>
                        <p className="text-sm">
                          {p.category} · {money(p.purchase)} / {p.unit}
                        </p>
                        <p className="text-sm">
                          Pozostało do wydania łącznie {fmt(required)} {p.unit}
                          {buy > 0 && (
                            <b className="text-orange-500">
                              {" "}
                              · Dokup {fmt(buy)} {p.unit}
                            </b>
                          )}
                        </p>
                        {project && (
                          <div className="rounded-xl bg-muted p-3 text-sm">
                            {title(project)} · plan {fmt(n?.quantity || 0)} ·
                            wydano netto {fmt(used(project))} · pozostało{" "}
                            {fmt(n?.left || 0)} {p.unit}
                            {n && (
                              <button
                                className="block py-2 underline"
                                disabled={busy}
                                onClick={() => remove(n)}
                              >
                                Usuń zapotrzebowanie
                              </button>
                            )}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                          <Button size="sm" onClick={() => open("in", p.id)}>
                            Przyjmij
                          </Button>
                          <Button
                            size="sm"
                            disabled={!available}
                            variant="outline"
                            onClick={() => open("out", p.id)}
                          >
                            Wydaj
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={!projects.length}
                            onClick={() => open("need", p.id)}
                          >
                            Zapotrzebowanie
                          </Button>
                          {project && used(project) > 0 && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => open("return", p.id)}
                            >
                              Zwrot
                            </Button>
                          )}
                        </div>
                      </article>
                    );
                  })}
              </div>
            </>
          )}
          {tab === "buy" && (
            <>
              <div className={box}>
                <p>Zakupy dla wszystkich projektów</p>
                <p className="font-bold text-2xl">{money(sum)}</p>
                <p className="text-sm">
                  Koszt według aktualnych cen zakupu. Od brakujących ilości
                  odejmujemy wspólny zapas tylko raz.
                </p>
                {list.length > 0 && (
                  <Button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(summary);
                        tell("Skopiowano listę zakupów.");
                      } catch {
                        warn("Skopiuj listę ręcznie.");
                        window.prompt("Lista zakupów", summary);
                      }
                    }}
                  >
                    Kopiuj listę
                  </Button>
                )}
              </div>
              {!list.length && (
                <p>Brak niedoborów. Zapotrzebowanie ustawisz w magazynie.</p>
              )}
              {list.map((r) => (
                <article key={r.p.id} className={box}>
                  <h2 className="font-semibold">
                    {r.p.name} · {fmt(r.buy)} {r.p.unit} · {money(r.cost)}
                  </h2>
                  <p>
                    Na stanie {fmt(r.available)} · potrzeba {fmt(r.required)}{" "}
                    {r.p.unit}
                  </p>
                  {r.lines
                    .filter((n) => n.left)
                    .map((n) => (
                      <p className="text-sm" key={n.project_id}>
                        {title(n.project_id)} · {fmt(n.left)} {r.p.unit}
                      </p>
                    ))}
                  <Button onClick={() => open("in", r.p.id, undefined, r.buy)}>
                    Przyjmij zakup
                  </Button>
                </article>
              ))}
            </>
          )}
          {tab === "history" && (
            <>
              <p className="text-sm">
                Wszystkie ruchy pokazują również dostawy do wspólnego magazynu.
              </p>
              {!data.moves.some(
                (m) => !project || m.project_id === project,
              ) && <p>Brak operacji.</p>}
              {data.moves
                .filter((m) => !project || m.project_id === project)
                .map((m) => {
                  const p = rows.find((r) => r.p.id === m.material_id)?.p;
                  return (
                    <article className={box} key={m.id}>
                      <b>
                        {p?.name} · {m.delta > 0 ? "+" : ""}
                        {fmt(m.delta)} {p?.unit}
                      </b>
                      <p>
                        {m.delta > 0
                          ? m.project_id
                            ? "Zwrot"
                            : "Przyjęcie"
                          : "Wydanie"}{" "}
                        · {m.project_id ? title(m.project_id) : "Magazyn"} ·{" "}
                        {new Date(m.created_at).toLocaleString("pl-PL", {
                          timeZone: "Europe/Warsaw",
                        })}
                      </p>
                      {m.note && <p>{m.note}</p>}
                    </article>
                  );
                })}
            </>
          )}
          {tab === "schedule" && (
            <>
              <div className="flex gap-2 flex-wrap items-center">
                <Button
                  disabled={!projects.length}
                  onClick={() => open("task")}
                >
                  + Etap prac
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/admin/kalendarz">Kalendarz</Link>
                </Button>
              </div>
              <p className="text-sm">
                Czas polski. Etapy mogą obejmować kilka dni. Nakładające się
                wizyty i prace oznaczymy przed zapisem.
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  [
                    "Zaległe",
                    tasks.filter((t) => active(t) && t.ends.slice(0, 16) <= now)
                      .length,
                  ],
                  [
                    "W trakcie",
                    tasks.filter((t) => t.state === "working").length,
                  ],
                  [
                    "Planowane",
                    tasks.filter((t) => t.state === "planned").length,
                  ],
                ].map(([label, count]) => (
                  <div key={label} className="rounded-xl bg-muted p-3 text-xs">
                    {label}
                    <b className="block text-xl">{count}</b>
                  </div>
                ))}
              </div>
              <label className="block">
                <input
                  type="checkbox"
                  checked={archive}
                  onChange={(e) => include(e.target.checked)}
                />{" "}
                Pokaż wykonane i anulowane
              </label>
              {!tasks.length && <p>Brak etapów w tym widoku.</p>}
              {tasks.map((t) => (
                <article className={box} key={t.id}>
                  <p className="text-sm text-primary">{period(t)}</p>
                  <h2 className="font-semibold">
                    {t.title} · {title(t.project_id)}
                  </h2>
                  <p>
                    {states[t.state]}{" "}
                    {active(t) && t.ends.slice(0, 16) <= now && (
                      <b className="text-orange-500"> · Po terminie</b>
                    )}
                  </p>
                  {t.notes && <p className="whitespace-pre-wrap">{t.notes}</p>}
                  {conflicts(t).map((c) => (
                    <p key={c.id} className="text-sm text-orange-500">
                      Nakłada się · {c.title} · {period(c)}
                    </p>
                  ))}
                  <Button variant="outline" onClick={() => open("task", "", t)}>
                    Edytuj etap i status
                  </Button>
                </article>
              ))}
            </>
          )}
        </>
      )}
      {panel && (
        <AdminDrawer
          open
          title={titles[panel]}
          description={
            panel === "task"
              ? "Harmonogram projektu"
              : current?.p.name || "Magazyn MPE"
          }
          dirty={dirty}
          busy={busy}
          onClose={close}
          footer={
            <div>
              {error && (
                <p role="alert" className="pb-2 text-orange-500">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                form="logistics"
                className="w-full"
                disabled={busy}
              >
                Zapisz
              </Button>
            </div>
          }
        >
          <form
            id="logistics"
            onSubmit={submit}
            onChange={() => change(true)}
            className="space-y-4 [&>label]:block"
          >
            {panel === "product" ? (
              <>
                <label>
                  Nazwa
                  <input
                    className={field}
                    required
                    name="name"
                    maxLength={120}
                  />
                </label>
                <label>
                  Kategoria
                  <select name="category" className={field}>
                    {groups
                      .filter((g) => g !== "Robocizna")
                      .map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                  </select>
                </label>
                <label>
                  Jednostka
                  <select name="unit" className={field}>
                    {units.map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Cena zakupu za jednostkę w zł
                  <input
                    className={field}
                    name="price"
                    required
                    inputMode="decimal"
                  />
                </label>
                <p>
                  Materiał trafi też do cennika z marżą 0%. Marżę ustawisz w
                  kalkulatorze. Dostawę dodasz przyciskiem „Przyjmij”.
                </p>
              </>
            ) : (
              <>
                {panel !== "in" && (
                  <label>
                    Projekt
                    <select
                      className={field}
                      value={target}
                      required={panel !== "out"}
                      onChange={(e) => assign(e.target.value)}
                    >
                      <option value="">
                        {panel === "out"
                          ? "Wydanie bez projektu"
                          : "Wybierz projekt"}
                      </option>
                      {projectOptions}
                    </select>
                  </label>
                )}
                {panel === "task" ? (
                  <>
                    <label>
                      Nazwa etapu
                      <input
                        required
                        className={field}
                        name="title"
                        defaultValue={job?.title}
                        placeholder="np. Układanie przewodów"
                        maxLength={120}
                      />
                    </label>
                    <label>
                      Rozpoczęcie
                      <input
                        required
                        className={field}
                        type="datetime-local"
                        value={start}
                        onChange={(e) => from(e.target.value)}
                      />
                    </label>
                    <label>
                      Zakończenie
                      <input
                        required
                        className={field}
                        type="datetime-local"
                        value={end}
                        onChange={(e) => to(e.target.value)}
                      />
                    </label>
                    <label>
                      Status
                      <select
                        className={field}
                        value={state}
                        onChange={(e) =>
                          status(e.target.value as Task["state"])
                        }
                      >
                        {Object.entries(states).map(([v, label]) => (
                          <option value={v} key={v}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                    {clashes.map((c) => (
                      <p key={c.id} className="text-orange-500">
                        Nakłada się · {c.title} · {period(c)}
                      </p>
                    ))}
                    <label>
                      Uwagi
                      <textarea
                        className={field}
                        name="notes"
                        maxLength={800}
                        defaultValue={job?.notes}
                      />
                    </label>
                  </>
                ) : (
                  <>
                    {panel === "need" && (
                      <label>
                        Materiał
                        <select
                          required
                          className={field}
                          value={material}
                          onChange={(e) => select(e.target.value)}
                        >
                          <option value="">Wybierz materiał</option>
                          {rows.map((r) => (
                            <option value={r.p.id} key={r.p.id}>
                              {r.p.name} · {r.p.unit}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                    <label>
                      {panel === "need" ? "Łącznie na cały projekt" : "Ilość"} ·{" "}
                      {current?.p.unit}
                      <input
                        required
                        className={field}
                        name="qty"
                        key={target + material}
                        inputMode="decimal"
                        defaultValue={
                          suggestion
                            ? suggestion / 100
                            : panel === "need" && requirement
                              ? requirement.quantity / 100
                              : ""
                        }
                      />
                    </label>
                    {current && (
                      <p>
                        Stan {fmt(current.available)} {current.p.unit}
                        {target && panel !== "in"
                          ? " · na projekt wydano netto " +
                            fmt(current.used(target))
                          : ""}
                      </p>
                    )}
                    {panel === "need" && requirement && (
                      <p>
                        Dotychczasowe zapotrzebowanie{" "}
                        {fmt(requirement.quantity)} {current?.p.unit} zostanie
                        zastąpione.
                      </p>
                    )}
                    {panel !== "need" && (
                      <label>
                        Notatka
                        <input name="note" maxLength={200} className={field} />
                      </label>
                    )}
                  </>
                )}
              </>
            )}
          </form>
        </AdminDrawer>
      )}
    </main>
  );
}
