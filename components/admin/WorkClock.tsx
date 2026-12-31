"use client";
import { useEffect, useState, useCallback, type FormEvent } from "react";
import { Timer, FileDown, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminDrawer } from "./AdminDrawer";
import { input } from "./WorkForms";
import { createClient } from "@/lib/supabase/client";
import { summary, type Order, type Entry, type Currency } from "@/lib/finance";
import {
  report,
  duration,
  rate,
  timeIn,
  type Session,
} from "@/lib/time-report";
import { downloadQuote } from "@/lib/quote-pdf";
const stamp = (s: string) =>
  new Date(s).toLocaleString("pl-PL", {
    timeZone: "Europe/Warsaw",
    dateStyle: "short",
    timeStyle: "short",
  });
export function WorkClock({
  orders,
  entries,
  period,
  currency,
}: {
  orders: Order[];
  entries: Entry[];
  period: string;
  currency: Currency;
}) {
  const [rows, list] = useState<Session[]>([]);
  const [ready, setReady] = useState(false);
  const [busy, lock] = useState(false);
  const [error, fail] = useState("");
  const [now, tick] = useState(Date.now);
  const [id, select] = useState("");
  const [open, show] = useState(false);
  const load = useCallback(async () => {
    const items: Session[] = [];
    for (let i = 0; ; i += 250) {
      const { data, error } = await createClient()
        .from("mpe_hours")
        .select("*")
        .order("started", { ascending: false })
        .range(i, i + 249);
      if (error) {
        fail("Nie można pobrać czasu pracy.");
        setReady(false);
        return;
      }
      items.push(...data);
      if (data.length < 250) break;
    }
    list(items);
    setReady(true);
    tick(Date.now());
  }, []);
  useEffect(() => {
    void load();
    const timer = setInterval(() => {
      if (!document.hidden) void load();
    }, 60000);
    return () => clearInterval(timer);
  }, [load]);
  const active = rows.find((r) => !r.stopped);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  const options = orders.filter((o) => o.currency === currency);
  const order = options.find((o) => o.id === id) ?? options[0];
  const selected = rows.filter((s) => s.order_id === order?.id);
  const span = selected.reduce((sum, s) => sum + timeIn(s, ""), 0);
  const worked = selected.filter((s) => timeIn(s, period) > 0);
  const perHour = rate(
    summary(
      entries.filter((e) => e.order_id === order?.id),
      currency,
    ).profit,
    span,
  );
  async function act(op: string, ref: string, form?: FormData) {
    if (busy) return;
    lock(true);
    fail("");
    try {
      const { error } = await createClient().rpc("mpe_clock", {
        op,
        ref,
        from_local: form?.get("from") || null,
        to_local: form?.get("to") || null,
      });
      if (error) throw error;
      if (op === "manual") show(false);
    } catch {
      fail(
        "Nie potwierdzono operacji. Sprawdź daty i czy godziny się nie nakładają.",
      );
    } finally {
      await load();
      lock(false);
    }
  }
  function manual(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (order) void act("manual", order.id, new FormData(e.currentTarget));
  }
  const message = error && (
    <p role="alert" className="text-sm text-red-300">
      {error}
    </p>
  );
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <Timer className="text-primary" />
          Czas pracy
        </h2>
        <Button
          variant="outline"
          disabled={!ready || busy}
          onClick={async () => {
            lock(true);
            fail("");
            try {
              await downloadQuote(
                report(orders, entries, rows, period, currency),
              );
            } catch {
              fail("Nie udało się wygenerować raportu.");
            } finally {
              lock(false);
            }
          }}
        >
          <FileDown />
          Raport PDF · {period} · {currency}
        </Button>
      </div>
      {!open && message}
      {!ready && (
        <Button
          variant="outline"
          onClick={() => {
            fail("");
            void load();
          }}
        >
          Odśwież czas
        </Button>
      )}
      {active && (
        <div className="space-y-2 rounded-xl border border-primary/40 p-4">
          <p className="break-words">
            {orders.find((o) => o.id === active.order_id)?.title} · od{" "}
            {stamp(active.started)}
          </p>
          <p className="text-3xl font-semibold text-primary">
            {duration(now - Date.parse(active.started))}
          </p>
          <Button
            className="w-full"
            disabled={busy}
            onClick={() => act("stop", active.id)}
          >
            Zatrzymaj i zapisz
          </Button>
        </div>
      )}
      {order ? (
        <>
          <select
            className={input}
            aria-label="Zlecenie do pomiaru czasu"
            value={order.id}
            onChange={(e) => select(e.target.value)}
          >
            {options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.title} · {o.deadline}
              </option>
            ))}
          </select>
          <div className="flex flex-wrap gap-2">
            {!active && (
              <Button
                disabled={busy || !ready}
                onClick={() => act("start", order.id)}
              >
                Uruchom stoper
              </Button>
            )}
            <Button
              variant="outline"
              disabled={busy || !ready}
              onClick={() => {
                fail("");
                show(true);
              }}
            >
              Dodaj godziny
            </Button>
          </div>
          {ready && (
            <>
              <p className="text-sm">
                Całe zlecenie · {duration(span)} ·{" "}
                {perHour === null
                  ? "Brak zakończonych sesji"
                  : (perHour / 100).toLocaleString("pl-PL", {
                      minimumFractionDigits: 2,
                    }) +
                    " " +
                    currency +
                    "/h"}
              </p>
              <p className="text-xs text-muted-foreground">
                Stawka z wpłat po kosztach bezpośrednich. Raport obejmuje
                wszystkie zlecenia w wybranej walucie i zakończone sesje.
              </p>
              <details>
                <summary className="cursor-pointer">
                  Historia · {period} ·{" "}
                  {duration(worked.reduce((n, r) => n + timeIn(r, period), 0))}
                </summary>
                {worked.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between border-t py-2 text-sm"
                  >
                    <div>
                      {stamp(r.started)} – {stamp(r.stopped!)}
                      <p>{duration(timeIn(r, period))} w okresie</p>
                    </div>
                    <Button
                      variant="ghost"
                      disabled={busy}
                      aria-label="Usuń sesję"
                      onClick={() => {
                        if (
                          confirm(
                            "Usunąć całą sesję, także jej część poza tym okresem?",
                          )
                        )
                          void act("remove", r.id);
                      }}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                ))}
              </details>
            </>
          )}
          <AdminDrawer
            open={open}
            onClose={() => show(false)}
            busy={busy}
            title="Dodaj godziny"
            description={order.title + " · czas polski"}
          >
            <form onSubmit={manual} className="space-y-4 [&_label]:block">
              {message}
              <label>
                Rozpoczęcie
                <input
                  required
                  name="from"
                  type="datetime-local"
                  className={input}
                />
              </label>
              <label>
                Zakończenie
                <input
                  required
                  type="datetime-local"
                  name="to"
                  className={input}
                />
              </label>
              <Button disabled={busy} className="w-full">
                Zapisz godziny
              </Button>
            </form>
          </AdminDrawer>
        </>
      ) : (
        <p>Dodaj zlecenie w {currency}, aby rejestrować czas pracy.</p>
      )}
    </section>
  );
}
