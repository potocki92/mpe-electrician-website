"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AdminDrawer } from "../AdminDrawer";
import { createClient } from "@/lib/supabase/client";
import {
  type Floor,
  type Mark,
  type Stage,
  stage,
  stages,
  symbols,
  progress,
  quantities,
  estimate,
  type Pricing,
} from "@/lib/plan";
import { money, decimal, type Quote } from "@/lib/work";
import { downloadQuote } from "@/lib/quote-pdf";
import { selling, type Product } from "@/lib/installation";
const field =
  "block w-full min-w-0 border bg-background p-2 rounded-xl text-base";
type Props = {
  floors: Floor[];
  close: () => void;
  apply: (f: Floor[]) => void;
};
export function Worksite({
  floors,
  close,
  apply,
  inspect,
}: Props & { inspect: (f: Floor, m: Mark) => void }) {
  const [filter, choose] = useState("");
  const [query, search] = useState("");
  const [current, select] = useState("");
  const all = floors.flatMap((f) => f.marks);
  const done = all.filter((m) => stage(m) === "Wykonane").length;
  const percent = all.length ? Math.round((done * 100) / all.length) : 0;
  return (
    <AdminDrawer
      title="Na budowie"
      description={done + " z " + all.length + " wykonanych · " + percent + "%"}
      open
      onClose={close}
      footer={
        <Button className="w-full" onClick={close}>
          Wróć do planu
        </Button>
      }
    >
      <div className="space-y-3 text-sm">
        <progress
          className="w-full accent-green-600"
          value={percent}
          max={100}
        />
        <p>
          Po zmianach naciśnij „Zapisz” na planie. Dotknij nazwy, aby dodać
          zdjęcie przed tynkowaniem.
        </p>
        <select
          aria-label="Piętro"
          className={field}
          value={current}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">Wszystkie kondygnacje</option>
          {floors.map((f) => (
            <option value={f.id} key={f.id}>
              {f.name}
            </option>
          ))}
        </select>
        <input
          className={field}
          placeholder="Pomieszczenie, obwód lub typ"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Status"
          className={field}
          value={filter}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">Wszystkie statusy</option>
          {stages.map((s) => (
            <option key={s} value={s}>
              {s} ({all.filter((m) => stage(m) === s).length})
            </option>
          ))}
        </select>
        {!all.length && <p>Dodaj pierwszy punkt lub trasę na planie.</p>}
        {floors
          .filter((f) => !current || current === f.id)
          .map((f) => (
            <div key={f.id}>
              {f.marks.map((m, i) => {
                const title = [
                  f.name,
                  "#" + (i + 1),
                  m.room,
                  m.circuit,
                  m.path.length === 1 ? symbols[m.kind][0] : "Trasa " + m.wire,
                  m.photo ? "Ze zdjęciem" : "",
                ]
                  .filter(Boolean)
                  .join(" · ");
                if (
                  (filter && stage(m) !== filter) ||
                  !title.toLowerCase().includes(query.trim().toLowerCase())
                )
                  return null;
                return (
                  <div key={m.id} className="border-t py-3 space-y-2">
                    <button
                      className="text-left font-semibold break-words py-2"
                      onClick={() => inspect(f, m)}
                    >
                      {title} →
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      {stages.map((s) => (
                        <button
                          key={s}
                          aria-pressed={s === stage(m)}
                          className={
                            "rounded-xl border p-3 " +
                            (s === stage(m)
                              ? s === "Do poprawy"
                                ? "bg-red-700 text-white"
                                : s === "Wykonane"
                                  ? "bg-green-700 text-white"
                                  : "bg-primary text-primary-foreground"
                              : "")
                          }
                          onClick={() => {
                            if (s !== stage(m))
                              apply(
                                floors.map((a) =>
                                  a === f
                                    ? {
                                        ...a,
                                        marks: a.marks.map((x) =>
                                          x === m ? progress(m, s) : x,
                                        ),
                                      }
                                    : a,
                                ),
                              );
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {!!m.history?.length && (
                      <details>
                        <summary>Historia ({m.history.length})</summary>
                        {m.history
                          .slice()
                          .reverse()
                          .map((h) => (
                            <p key={h.at}>
                              {new Date(h.at).toLocaleString("pl-PL")} ·{" "}
                              {h.state}
                            </p>
                          ))}
                      </details>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
      </div>
    </AdminDrawer>
  );
}
export function planQuote(floors: Floor[], rev: number): Quote | undefined {
  const { items, incomplete } = estimate(floors, floors[0]?.pricing || {});
  if (incomplete || !items.length) return;
  return {
    items,
    number: Math.max(1,rev),
    customer: "Instalacja elektryczna",
    location: floors
      .map((f) => f.name)
      .join(", ")
      .slice(0, 140),
    note: "Zestawienie obejmuje wyłącznie wymienione pozycje.",
    created_at: new Date().toISOString(),
    id: "",
    lead_id: "",
  };
}
export function Costs({ floors, close, apply, rev }: Props & { rev: number }) {
  const [rates, set] = useState<Pricing>(floors[0].pricing || {});
  const [catalog, load] = useState<Product[]>([]);
  const [error, warn] = useState("");
  const [keys, bump] = useState<Record<string, number>>({});
  const [dirty, change] = useState(false);
  useEffect(() => {
    void createClient()
      .from("mpe_materials")
      .select("name,unit,category,purchase,margin,rate,id")
      .order("name")
      .then(({ data, error }) => {
        if (error) warn("Cennik niedostępny. Wpisz ceny ręcznie.");
        else load(data || []);
      });
  }, []);
  const rows = quantities(floors);
  const result = estimate(floors, rates);
  const next = [{ ...floors[0], pricing: rates }, ...floors.slice(1)];
  const quote = planQuote(next, rev);
  return (
    <AdminDrawer
      title="Wycena i materiały"
      description="Wszystkie kondygnacje i rozdzielnica"
      open
      dirty={dirty}
      onClose={close}
      footer={
        <div className="space-y-2 text-sm">
          <p>
            Robocizna {money(result.labor)} · Materiały{" "}
            {money(result.materials)}
          </p>
          <p className="font-bold">
            {result.incomplete
              ? "Częściowo · braki: " + result.incomplete + " · "
              : "Razem "}
            {money(result.labor + result.materials)}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={!quote}
              onClick={() =>
                quote &&
                downloadQuote(quote).catch(() =>
                  warn("Nie udało się utworzyć PDF."),
                )
              }
            >
              PDF MPE
            </Button>
            <Button
              className="flex-1"
              onClick={() => {
                if (
                  Object.values(rates).some(
                    (r) =>
                      ![r.material, r.labor].every(
                        (n) =>
                          Number.isSafeInteger(n) && n >= 0 && n <= 100000000,
                      ),
                  )
                ) {
                  warn(
                    "Sprawdź stawki. Wpisz kwoty do miliona złotych z maksymalnie dwoma miejscami po przecinku.",
                  );
                  return;
                }
                if (dirty) apply(next);
                close();
              }}
            >
              Zastosuj stawki
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4 text-sm">
        <p>
          Ceny sprzedaży w zł za jednostkę. Na punkt przypada jeden komplet
          materiału. Długości wpisz w edycji tras. Po zastosowaniu stawek zapisz
          plan.
        </p>
        {!catalog.length && <p>Możesz wpisać stawki ręcznie.</p>}
        {error && <p role="alert">{error}</p>}
        {!rows.length && <p>Dodaj punkty, trasy lub aparaty na planie.</p>}
        {rows.map(({ key, name, unit, qty, missing }) => {
          const rate = rates[key] || { labor: 0, material: 0 };
          function update(p: Partial<Pricing[string]>) {
            set({ ...rates, [key]: { ...rate, ...p } });
            change(true);
          }
          return (
            <section className="space-y-2 border-t pt-3" key={key}>
              <h3 className="font-semibold">
                {name} · {qty / 100} {unit}
              </h3>
              {!!missing && (
                <p className="text-orange-500">
                  Brak długości dla tras: {missing}
                </p>
              )}
              <label>
                <input
                  type="checkbox"
                  checked={!!rate.skip}
                  onChange={(e) => update({ skip: e.target.checked })}
                />{" "}
                Pomiń w wycenie
              </label>
              {!rate.skip && (
                <div className="grid grid-cols-2 gap-2">
                  {(["labor", "material"] as const).map((k) => {
                    const products = catalog.filter(
                      (p) =>
                        (p.category === "Robocizna") === (k === "labor") &&
                        (p.unit === unit ||
                          (unit === "pkt" &&
                            ["kpl.", "szt."].includes(p.unit))) &&
                        selling(p) > 0,
                    );
                    return (
                      <div key={k}>
                        <label>
                          {k === "labor" ? "Robocizna" : "Materiał"}
                          <input
                            type="number"
                            step=".01"
                            min="0"
                            max="1000000"
                            inputMode="decimal"
                            className={field}
                            placeholder="0,00"
                            key={keys[key + k] || 0}
                            defaultValue={rate[k] ? rate[k] / 100 : ""}
                            onChange={(e) => {
                              const n = decimal(e.target.value || "0");
                              update({
                                [k]: n,
                                ...(k === "material"
                                  ? { label: undefined }
                                  : {}),
                              });
                            }}
                          />
                        </label>
                        {!!products.length && (
                          <select
                            aria-label="Cennik"
                            className={field}
                            value=""
                            onChange={(e) => {
                              const p = products.find(
                                (x) => x.id === e.target.value,
                              );
                              if (p)
                                bump({
                                  ...keys,
                                  [key + k]: (keys[key + k] || 0) + 1,
                                });
                              if (p)
                                update({
                                  [k]: selling(p),
                                  ...(k === "material"
                                    ? { label: p.name }
                                    : {}),
                                });
                            }}
                          >
                            <option value="">Z cennika</option>
                            {products.map((p) => (
                              <option value={p.id} key={p.id}>
                                {p.name} · {money(selling(p))}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              {rate.label && <p>{rate.label}</p>}
              {!rate.skip && !rate.material && !rate.labor && (
                <p className="text-orange-500">
                  Uzupełnij cenę lub pomiń pozycję.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </AdminDrawer>
  );
}
