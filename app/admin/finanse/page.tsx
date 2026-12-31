"use client";
import {WorkClock} from "@/components/admin/WorkClock";
import {
  useState,
  useEffect,
  useCallback,
  useRef,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { warsaw, datePL, type Job } from "@/lib/work";
import {
  type Currency,
  type Entry,
  type Order,
  type Kind,
  categories,
  summary,
  cents,
  shift,
  status,
  income,
} from "@/lib/finance";

const card = "rounded-2xl border bg-card p-4 sm:p-5";
const field =
  "mt-1 block w-full min-w-0 max-w-full rounded-xl border bg-background px-3 py-3 text-base";
const muted = "text-sm text-muted-foreground";
const costs = (Object.keys(categories) as Kind[]).filter((k) => !income(k));
const months = "Sty Lut Mar Kwi Maj Cze Lip Sie Wrz Paź Lis Gru".split(" ");
const titles = {
  create: "Nowe rozliczenie",
  edit: "Edytuj rozliczenie",
  cost: "Dodaj koszt",
  payment: "Zapisz wpłatę",
  details: "Szczegóły",
};
type Mode = keyof typeof titles;
async function readAll<T>(table: string, columns = "*") {
  const rows: T[] = [];
  for (let i = 0; ; i += 250) {
    const { data, error } = await createClient()
      .from(table)
      .select(columns)
      .order("id")
      .range(i, i + 249);
    if (error) throw error;
    rows.push(...(data as unknown as T[]));
    if (data.length < 250) return rows;
  }
}

export default function Finance() {
  const { user, logout, isLoading } = useAdminAuth();
  const [today, setToday] = useState(() => warsaw());
  const [period, setPeriod] = useState(() => warsaw().slice(0, 7));
  const [currency, setCurrency] = useState<Currency>("PLN");
  const [orders, setOrders] = useState<Order[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [mode, setMode] = useState<Mode>();
  const [selected, select] = useState("");
  const [filter, setFilter] = useState("Wszystkie");
  const [query, search] = useState("");
  const [busy, lock] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, fail] = useState("");
  const [dirty, change] = useState(false);
  const [job, setJob] = useState("");
  const [title, nameOrder] = useState("");
  const request = useRef("");
  const version = useRef(0);

  const load = useCallback(async (initial = false) => {
    const v = ++version.current;
    try {
      const [o, e, j] = await Promise.all([
        readAll<Order>("mpe_orders"),
        readAll<Entry>("mpe_entries"),
        readAll<Job>("mpe_jobs", "id,title,starts,state"),
      ]);
      const params = new URLSearchParams(location.search);
      let id = initial ? params.get("order") : null;
      const alert = initial && params.get("alert");
      if (alert && /^[a-f0-9-]{36}$/i.test(alert)) {
        const { data } = await createClient()
          .from("mpe_alerts")
          .update({ read_at: new Date().toISOString() })
          .eq("kind", "payment")
          .eq("id", alert)
          .select("order_id")
          .maybeSingle();
        id = data?.order_id;
      }
      if (v !== version.current) return;
      const target = o.find((x) => x.id === id);
      if (target) {
        setCurrency(target.currency);
        select(target.id);
        setMode("details");
        history.replaceState(null, "", "/admin/finanse");
      }
      setOrders(o.sort((a, b) => a.deadline.localeCompare(b.deadline)));
      setEntries(e.sort((a, b) => b.booked.localeCompare(a.booked)));
      setJobs(j.sort((a, b) => b.starts.localeCompare(a.starts)));
      setToday(warsaw());
      setLoaded(true);
      fail("");
    } catch {
      if (v === version.current) {
        setLoaded(false);
        fail("Nie można pobrać rozliczeń. Odśwież dane przed dalszą pracą.");
      }
    }
  }, []);
  useEffect(() => {
    if (!user) return;
    void load(true);
    return () => {
      version.current++;
    };
  }, [user, load]);
  useEffect(() => {
    if (!user || busy || dirty) return;
    const refresh = () => {
      if (!document.hidden) void load();
    };
    document.addEventListener("visibilitychange", refresh);
    const timer = setInterval(() => setToday(warsaw()), 60000);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [user, busy, dirty, load]);

  if (!user)
    return (
      <div className="p-8">
        {isLoading ? (
          "Sprawdzam dostęp…"
        ) : (
          <Link href="/admin/login">Zaloguj się</Link>
        )}
      </div>
    );
  const money = (n: number) =>
    new Intl.NumberFormat("pl-PL", { style: "currency", currency }).format(
      n / 100,
    );
  const annual = period.length === 4;
  const year = period.slice(0, 4);
  const now = summary(entries, currency, period),
    prev = summary(entries, currency, shift(period, -1));
  const points = months.map((label, i) => {
    const key = year + "-" + String(i + 1).padStart(2, "0");
    return { label, key, ...summary(entries, currency, key) };
  });
  const peak = Math.max(1, ...points.flatMap((p) => [p.received, p.cost]));
  const all = orders.filter((o) => o.currency === currency);
  const current = all.find((o) => o.id === selected);
  const due = all.filter((o) => o.paid < o.total);
  const late = due.filter((o) => o.deadline < today);
  const balance = (list: Order[]) =>
    list.reduce((s, o) => s + o.total - o.paid, 0);
  const visible = all.filter(
    (o) =>
      (filter === "Wszystkie" || status(o, today) === filter) &&
      o.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const historyRows = entries.filter(
    (e) => e.currency === currency && e.booked.startsWith(period),
  );
  const linked = entries.filter((e) => e.order_id === selected);
  const detail = summary(linked, currency);
  function open(next: Mode, id = "") {
    const order = orders.find((o) => o.id === id);
    select(id);
    setMode(next);
    change(false);
    fail("");
    setJob("");
    nameOrder(order?.title || "");
    request.current = crypto.randomUUID();
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const get = (k: string) => String(data.get(k) || "").trim();
    const amount = cents(get("amount"));
    if (!amount)
      return fail(
        "Podaj dodatnią kwotę z dokładnością do dwóch miejsc po przecinku.",
      );
    const db = createClient();
    lock(true);
    fail("");
    try {
      if (mode === "create" || mode === "edit") {
        if (!title.trim()) return fail("Wpisz nazwę zlecenia.");
        if (current && amount < current.paid)
          return fail("Wartość jest niższa od sumy wpłat.");
        const values = {
          title: title.trim(),
          deadline: get("date"),
          total: amount,
        };
        const table = db.from("mpe_orders");
        const { error } = await (
          current
            ? table
                .update(values)
                .eq("id", current.id)
                .eq("total", current.total)
                .eq("deadline", current.deadline)
                .eq("title", current.title)
            : table.insert({
                ...values,
                id: request.current,
                currency,
                job_id: job || null,
              })
        )
          .select("id")
          .single();
        if (error) throw error;
      } else {
        const order = all.find((o) => o.id === selected);
        if (mode === "payment" && (!order || amount > order.total - order.paid))
          return fail("Wybierz zlecenie i sprawdź kwotę pozostałą do zapłaty.");
        const { error } = await db
          .from("mpe_entries")
          .insert({
            id: request.current,
            currency,
            order_id: selected || null,
            amount,
            category: get("kind"),
            note: get("note"),
            booked: get("date"),
          });
        if (error) throw error;
        setPeriod(get("date").slice(0, 7));
      }
      setMode(undefined);
      change(false);
      setFilter("Wszystkie");
      search("");
      await load();
    } catch {
      fail(
        "Nie potwierdzono zapisu. Sprawdź saldo, powiązanie wizyty i połączenie. Odśwież dane przed kolejną próbą.",
      );
    } finally {
      lock(false);
    }
  }
  async function cancel(e: Entry) {
    if (
      !confirm(
        "Anulować wpis " +
          categories[e.category] +
          " na " +
          money(e.amount) +
          "? Pozostanie w historii bez wpływu na saldo.",
      )
    )
      return;
    lock(true);
    try {
      const { error } = await createClient()
        .from("mpe_entries")
        .update({ voided: true })
        .eq("id", e.id)
        .eq("voided", false)
        .select("id")
        .single();
      if (error) throw error;
      await load();
    } catch {
      fail("Nie udało się potwierdzić anulowania. Odśwież dane.");
    } finally {
      lock(false);
    }
  }
  function list(rows: Entry[]) {
    return rows.length ? (
      rows.map((e) => (
        <div
          key={e.id}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3 last:border-0"
        >
          <div className="min-w-0 flex-1 break-words">
            <span className="font-medium">{categories[e.category]}</span>
            <p className={muted}>
              {datePL(e.booked)} ·{" "}
              {all.find((o) => o.id === e.order_id)?.title || "Koszt ogólny"}
            </p>
            {e.note && <p className="text-sm">{e.note}</p>}
          </div>
          <div className="text-right">
            <div
              className={
                e.voided
                  ? "line-through opacity-50"
                  : income(e.category)
                    ? "text-emerald-400"
                    : "text-orange-300"
              }
            >
              {income(e.category) ? "+" : "−"}
              {money(e.amount)}
            </div>
            {e.voided ? (
              <span className={muted}>Anulowano</span>
            ) : (
              <button
                className="min-h-10 text-xs text-muted-foreground underline"
                disabled={busy}
                onClick={() => cancel(e)}
              >
                Anuluj wpis
              </button>
            )}
          </div>
        </div>
      ))
    ) : (
      <p className={muted}>Brak operacji w tym okresie.</p>
    );
  }
  const message = error && (
    <p
      role="alert"
      className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300"
    >
      {error}
    </p>
  );
  return (
    <>
      <AdminHeader onLogout={logout} />
      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 pb-24 tabular-nums">
        <Link href="/admin" className={muted}>
          ← Panel MPE
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-semibold">Finanse</h1>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              aria-label="Odśwież"
              disabled={busy}
              onClick={() => load()}
            >
              <RefreshCw />
            </Button>
            {(["PLN", "EUR"] as const).map((c) => (
              <Button
                key={c}
                variant={currency === c ? "default" : "outline"}
                aria-pressed={currency === c}
                onClick={() => {
                  setCurrency(c);
                  setFilter("Wszystkie");
                  search("");
                }}
              >
                {c}
              </Button>
            ))}
          </div>
        </div>
        {!mode && message}
        {!loaded ? (
          !error && <p>Ładowanie rozliczeń…</p>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-2">
              <Button className="h-12 px-1" onClick={() => open("create")}>
                <Plus />
                Zlecenie
              </Button>
              <Button
                className="h-12 px-1"
                variant="outline"
                onClick={() => open("payment")}
              >
                <ArrowDownLeft className="text-emerald-400" />
                Wpłata
              </Button>
              <Button
                className="h-12 px-1"
                variant="outline"
                onClick={() => open("cost")}
              >
                <ArrowUpRight className="text-orange-300" />
                Koszt
              </Button>
            </div>
            <section className={card + " space-y-5"}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center">
                  <Button
                    variant="ghost"
                    aria-label="Wstecz"
                    onClick={() => setPeriod(shift(period, -1))}
                  >
                    <ChevronLeft />
                  </Button>
                  <strong>
                    {annual
                      ? year
                      : months[Number(period.slice(5)) - 1] + " " + year}
                  </strong>
                  <Button
                    variant="ghost"
                    aria-label="Dalej"
                    onClick={() => setPeriod(shift(period, 1))}
                  >
                    <ChevronRight />
                  </Button>
                </div>
                <Button
                  variant="outline"
                  onClick={() =>
                    setPeriod(annual ? year + today.slice(4, 7) : year)
                  }
                >
                  {annual ? "Pokaż miesiąc" : "Cały rok"}
                </Button>
              </div>
              <div>
                <p className={muted}>Wynik przed podatkiem</p>
                <p
                  className={
                    "break-words text-3xl font-semibold " +
                    (now.profit < 0 ? "text-orange-300" : "text-primary")
                  }
                >
                  {money(now.profit)}
                </p>
                <p className={muted}>
                  {now.profit > prev.profit ? "+" : ""}
                  {money(now.profit - prev.profit)} względem{" "}
                  {annual ? "poprzedniego roku" : "poprzedniego miesiąca"}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {(["received", "cost"] as const).map((k) => (
                  <div key={k} className="break-words">
                    <p
                      className={
                        k === "cost" ? "text-orange-300" : "text-emerald-400"
                      }
                    >
                      {k === "cost" ? "Wydatki" : "Wpływy"}
                    </p>
                    <strong>{money(now[k])}</strong>
                    <p className={muted}>Poprzednio {money(prev[k])}</p>
                  </div>
                ))}
              </div>
              <div
                className="grid grid-cols-12 gap-0.5"
                aria-label="Wybierz miesiąc"
              >
                {points.map((p) => (
                  <button
                    key={p.key}
                    aria-pressed={period === p.key}
                    title={
                      p.label +
                      " · Wpływy " +
                      money(p.received) +
                      " · Koszty " +
                      money(p.cost)
                    }
                    onClick={() => setPeriod(p.key)}
                    className={
                      "rounded-md py-2 text-[10px] sm:text-xs hover:bg-muted " +
                      (p.key === period
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground")
                    }
                  >
                    <span className="mx-auto flex h-24 w-4 items-end gap-0.5 sm:w-8">
                      <span
                        className="w-1/2 rounded-t bg-emerald-400"
                        style={{ height: (100 * p.received) / peak + "%" }}
                      />
                      <span
                        className="w-1/2 rounded-t bg-orange-300"
                        style={{ height: (100 * p.cost) / peak + "%" }}
                      />
                    </span>
                    <span className="mt-1 block border-t pt-2">{p.label}</span>
                  </button>
                ))}
              </div>
              <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {costs.map((k) => (
                  <div
                    className="flex flex-wrap justify-between gap-1 text-sm"
                    key={k}
                  >
                    <span className={muted}>{categories[k]}</span>
                    {money(now.sums[k])}
                  </div>
                ))}
              </div>
              <p className={muted}>
                Wpłaty i zaliczki pomniejszone o zapisane koszty według dat
                operacji. Bez przeliczania walut.
              </p>
            </section>
            <WorkClock orders={orders} entries={entries} period={period} currency={currency}/>
            <section className={card + " space-y-4"}>
              <h2 className="text-xl font-semibold">
                Płatności <span className={muted}>· wszystkie terminy</span>
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-muted p-3">
                  <p className={muted}>Do otrzymania · {due.length}</p>
                  <strong className="text-xl">{money(balance(due))}</strong>
                </div>
                <button
                  onClick={() => {
                    search("");
                    setFilter("Po terminie");
                  }}
                  className="rounded-xl bg-orange-400/10 p-3 text-left text-orange-300"
                >
                  <p className="text-sm">W tym po terminie · {late.length}</p>
                  <strong className="text-xl">{money(balance(late))}</strong>
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  className={field}
                  type="search"
                  aria-label="Szukaj zlecenia"
                  placeholder="Szukaj zlecenia"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
                <select
                  className={field}
                  aria-label="Filtr płatności"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {[
                    "Wszystkie",
                    "Po terminie",
                    "Do zapłaty",
                    "Częściowo",
                    "Opłacone",
                  ].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              {visible.map((o) => (
                <button
                  key={o.id}
                  className="block w-full space-y-2 border-t py-3 text-left"
                  onClick={() => open("details", o.id)}
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="min-w-0 break-words">{o.title}</strong>
                    <ChevronRight className="size-4 shrink-0" />
                  </div>
                  <div className="flex flex-wrap justify-between gap-1 text-sm">
                    <span
                      className={
                        o.paid === o.total
                          ? "text-emerald-400"
                          : o.deadline < today
                            ? "text-orange-300"
                            : "text-primary"
                      }
                    >
                      {status(o, today)} · {datePL(o.deadline)}
                    </span>
                    <span>Pozostało {money(o.total - o.paid)}</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded bg-muted">
                    <div
                      className="h-full bg-primary"
                      style={{ width: (100 * o.paid) / o.total + "%" }}
                    />
                  </div>
                  <p className={muted}>
                    Wpłacono {money(o.paid)} z {money(o.total)}
                  </p>
                </button>
              ))}
              {!visible.length && (
                <p className={muted}>
                  {all.length
                    ? "Brak pasujących zleceń."
                    : "Dodaj zlecenie, aby zapisać zaliczkę i termin płatności."}
                </p>
              )}
              <p className={muted}>
                Przypomnienie o zaległości pojawi się od 9:00 czasu polskiego w
                dniu po terminie. Powiadomienia na telefon włączysz w
                ustawieniach przypomnień.
              </p>
            </section>
            <section className={card}>
              <h2 className="mb-3 text-xl font-semibold">
                Historia operacji · {period}
              </h2>
              {list(historyRows)}
            </section>
          </>
        )}
      </main>
      <AdminDrawer
        open={!!mode}
        onClose={() => {
          setMode(undefined);
          change(false);
          if (loaded) fail("");
        }}
        title={
          mode === "details"
            ? current?.title || "Rozliczenie"
            : mode
              ? titles[mode]
              : "Finanse"
        }
        description={
          mode === "details" && current
            ? "Termin płatności · " + datePL(current.deadline)
            : "Rozliczenie w " + currency
        }
        busy={busy}
        dirty={dirty}
        scrollKey={mode}
        footer={
          mode &&
          mode !== "details" && (
            <Button
              className="h-12 w-full"
              form="finance-form"
              type="submit"
              disabled={busy || !loaded || (mode === "payment" && !selected)}
            >
              {busy ? "Zapisywanie…" : "Zapisz"}
            </Button>
          )
        }
      >
        {message}
        {mode === "details" && current ? (
          <div className="space-y-5">
            <div className={card + " space-y-3"}>
              {(
                [
                  ["Wartość zlecenia", current.total],
                  ["Otrzymano", current.paid],
                  ["W tym zaliczki", detail.sums.advance],
                  ["Do zapłaty", current.total - current.paid],
                  ["Koszty bezpośrednie", detail.cost],
                  ["Wynik z wpłat", current.paid - detail.cost],
                  ["Po pełnej zapłacie", current.total - detail.cost],
                ] as const
              ).map(([label, n]) => (
                <div
                  key={label}
                  className="flex flex-wrap justify-between gap-1"
                >
                  <span className={muted}>{label}</span>
                  <strong>{money(n)}</strong>
                </div>
              ))}
              <p className="text-primary">
                Marża po zapłacie{" "}
                {(((current.total - detail.cost) * 100) / current.total)
                  .toFixed(1)
                  .replace(".", ",")}
                %
              </p>
              <p className={muted}>Bez kosztów ogólnych i podatku.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {current.paid < current.total && (
                <Button onClick={() => open("payment", selected)}>
                  Dodaj wpłatę
                </Button>
              )}
              <Button variant="outline" onClick={() => open("cost", selected)}>
                Dodaj koszt
              </Button>
              <Button variant="outline" onClick={() => open("edit", selected)}>
                Edytuj
              </Button>
            </div>
            <h3 className="font-semibold">Wszystkie operacje zlecenia</h3>
            {list(linked)}
          </div>
        ) : (
          mode &&
          mode !== "details" && (
            <form
              key={mode}
              id="finance-form"
              onChange={() => change(true)}
              onSubmit={save}
              className="space-y-5 [&_label]:block"
            >
              {mode === "create" || mode === "edit" ? (
                <>
                  {mode === "create" && (
                    <label>
                      Wizyta w kalendarzu
                      <select
                        className={field}
                        value={job}
                        onChange={(e) => {
                          setJob(e.target.value);
                          nameOrder(
                            jobs.find((j) => j.id === e.target.value)?.title ||
                              "",
                          );
                        }}
                      >
                        <option value="">Bez powiązania</option>
                        {jobs
                          .filter(
                            (j) =>
                              j.state !== "cancelled" &&
                              !orders.some((o) => o.job_id === j.id),
                          )
                          .map((j) => (
                            <option key={j.id} value={j.id}>
                              {datePL(j.starts)} · {j.title}
                            </option>
                          ))}
                      </select>
                    </label>
                  )}
                  <label>
                    Nazwa zlecenia
                    <input
                      className={field}
                      required
                      maxLength={120}
                      value={title}
                      onChange={(e) => nameOrder(e.target.value)}
                      placeholder="np. Instalacja w domu · Bolesławiec"
                    />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    Zlecenie
                    <select
                      required={mode === "payment"}
                      value={selected}
                      onChange={(e) => select(e.target.value)}
                      className={field}
                    >
                      <option value="">
                        {mode === "cost" ? "Koszt ogólny" : "Wybierz zlecenie"}
                      </option>
                      {(mode === "payment" ? due : all).map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.title} · {datePL(o.deadline)}
                        </option>
                      ))}
                    </select>
                  </label>
                  {mode === "payment" && !due.length && (
                    <Button type="button" onClick={() => open("create")}>
                      Dodaj pierwsze nieopłacone zlecenie
                    </Button>
                  )}
                  {mode === "payment" && current && (
                    <p className="text-primary">
                      Pozostało {money(current.total - current.paid)}
                    </p>
                  )}
                  <label>
                    Rodzaj
                    <select className={field} name="kind">
                      {(mode === "payment"
                        ? (["payment", "advance"] as Kind[])
                        : costs
                      ).map((k) => (
                        <option value={k} key={k}>
                          {categories[k]}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              <label>
                {mode === "create" || mode === "edit"
                  ? "Wartość zlecenia"
                  : "Kwota"}{" "}
                ({currency})
                <input
                  className={field}
                  name="amount"
                  required
                  inputMode="decimal"
                  placeholder="0,00"
                  defaultValue={
                    mode === "edit" && current
                      ? (current.total / 100).toFixed(2).replace(".", ",")
                      : ""
                  }
                />
              </label>
              <label>
                {mode === "create" || mode === "edit"
                  ? "Termin płatności"
                  : "Data operacji"}
                <input
                  type="date"
                  name="date"
                  className={field}
                  required
                  defaultValue={mode === "edit" ? current?.deadline : today}
                  max={
                    mode === "payment" || mode === "cost" ? today : undefined
                  }
                />
              </label>
              {(mode === "cost" || mode === "payment") && (
                <label>
                  Opis (opcjonalnie)
                  <input name="note" className={field} maxLength={250} />
                </label>
              )}
            </form>
          )
        )}
      </AdminDrawer>
    </>
  );
}
