"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { input, PdfButton } from "@/components/admin/WorkForms";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { createClient } from "@/lib/supabase/client";
import { decimal, money, datePL, type Quote } from "@/lib/work";
import {
  calculate,
  selling,
  groups,
  units,
  type Product,
  type Part,
} from "@/lib/installation";

type Contact = {
  id: string;
  name: string;
  location: string | null;
  created_at: string;
};
type Panel = "edit" | "pick" | "quote";
const card = "rounded-2xl border bg-card p-4 sm:p-5";
const muted = "text-sm text-muted-foreground";
const presets = [
  ["Punkt elektryczny", "pkt"],
  ["Instalacja elektryczna", "m²"],
  ["Montaż osprzętu", "szt."],
];
async function read<T>(table: string, select: string) {
  const rows: T[] = [];
  for (let i = 0; ; i += 250) {
    let q = createClient().from(table).select(select);
    if (table === "leads")
      q = q.is("deleted_at", null).order("created_at", { ascending: false });
    const { data, error } = await q.order("id").range(i, i + 249);
    if (error) throw error;
    rows.push(...(data as unknown as T[]));
    if (data.length < 250) return rows;
  }
}
function result(parts: Part[]) {
  try {
    return { data: calculate(parts) };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Sprawdź dane." };
  }
}
export default function Calculator() {
  const { user, isLoading, logout } = useAdminAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loaded, ready] = useState(false);
  const [parts, setParts] = useState<Part[]>([]);
  const [panel, setPanel] = useState<Panel>();
  const [category, group] = useState("");
  const [search, query] = useState("");
  const [error, fail] = useState("");
  const [busy, lock] = useState(false);
  const [dirty, change] = useState(false);
  const [edit, setEdit] = useState<Product>();
  const [amount, price] = useState("");
  const [percent, margin] = useState("0");
  const [kind, choose] = useState("Inne");
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [lead, select] = useState("");
  const [customer, name] = useState("");
  const [location, place] = useState("");
  const [saved, save] = useState<Quote>();
  const [catalog, show] = useState(false);
  const [unit, setUnit] = useState("szt.");
  const [label, setLabel] = useState("");
  async function load() {
    try {
      setProducts(await read<Product>("mpe_materials", "*"));
      ready(true);
      fail("");
    } catch {
      fail("Nie można pobrać cennika. Spróbuj ponownie.");
    }
  }
  useEffect(() => {
    if (user) void load();
  }, [user]);
  useEffect(() => {
    if (!parts.length || saved) return;
    function guard(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [parts, saved]);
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
  const labor = kind === "Robocizna";
  const draft = {
    id: edit?.id || "",
    name: label.trim(),
    category: kind,
    unit,
    purchase: labor ? 0 : decimal(amount),
    rate: labor ? decimal(amount) : 0,
    margin: labor ? 0 : decimal(percent),
  };
  const valid =
    !!draft.name &&
    decimal(amount) > 0 &&
    draft.margin >= 0 &&
    draft.margin < 10000 &&
    selling(draft) <= 100000000 &&
    draft.purchase * 10000 <= 100000000 * (10000 - draft.margin);
  const visible = products
    .filter(
      (p) =>
        (!category || p.category === category) &&
        p.name.toLowerCase().includes(search.trim().toLowerCase()),
    )
    .sort((a, b) => a.name.localeCompare(b.name, "pl"));
  const { data: calc, error: warning } = result(parts);
  function open(p?: Panel) {
    setPanel(p);
    fail("");
    change(false);
    query("");
    group("");
  }
  function editor(p?: Product, preset?: string[]) {
    setEdit(p);
    choose(p?.category || (preset ? "Robocizna" : "Inne"));
    setLabel(p?.name || preset?.[0] || "");
    setUnit(p?.unit || preset?.[1] || "szt.");
    price(p ? String((p.rate || p.purchase) / 100) : "");
    margin(String((p?.margin || 0) / 100));
    open("edit");
  }
  function add(p: Product) {
    if (parts.length >= 60) return fail("Wycena mieści 60 pozycji.");
    setParts([...parts, { product: p, quantity: "1" }]);
    save(undefined);
    show(false);
    open();
  }
  function patch(i: number, quantity?: string) {
    setParts(
      quantity === undefined
        ? parts.filter((_, idx) => idx !== i)
        : parts.map((r, idx) => (idx === i ? { ...r, quantity } : r)),
    );
    save(undefined);
  }
  async function store(append: boolean) {
    if (!valid)
      return fail(
        "Podaj nazwę, dodatnią cenę i marżę od 0 do 99,99%. Cena sprzedaży nie może przekraczać 1 mln zł.",
      );
    lock(true);
    try {
      const table = createClient().from("mpe_materials");
      const row = { ...draft, id: edit?.id || crypto.randomUUID() };
      const { data, error } = await (
        edit ? table.update(row).eq("id", edit.id) : table.insert(row)
      )
        .select()
        .single();
      if (error) {
        fail(
          error.code === "23505"
            ? "Ta nazwa i jednostka już istnieją w kategorii."
            : "Nie potwierdzono zapisu. Sprawdź cennik.",
        );
        return;
      }
      setProducts([...products.filter((p) => p.id !== data.id), data]);
      if (append) add(data);
      else open();
    } catch {
      fail("Sprawdź połączenie.");
    } finally {
      lock(false);
    }
  }
  async function remove(p: Product) {
    if (
      !confirm(
        "Usunąć „" +
          p.name +
          "” z cennika? Bieżące i zapisane wyceny pozostaną bez zmian.",
      )
    )
      return;
    lock(true);
    try {
      const { error } = await createClient()
        .from("mpe_materials")
        .delete()
        .eq("id", p.id)
        .select("id")
        .single();
      if (error) throw error;
      setProducts(products.filter((r) => r.id !== p.id));
    } catch {
      fail("Nie udało się potwierdzić usunięcia.");
    } finally {
      lock(false);
    }
  }
  async function quote() {
    open("quote");
    select("");
    name("");
    place("");
    lock(true);
    try {
      setContacts(await read<Contact>("leads", "id,name,location,created_at"));
    } catch {
      setContacts([]);
      fail("Nie udało się pobrać zgłoszeń.");
    } finally {
      lock(false);
    }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!calc || busy || !lead || !customer.trim()) return;
    const note = String(new FormData(e.currentTarget).get("note") || "");
    lock(true);
    try {
      const { data, error } = await createClient()
        .from("mpe_quotes")
        .insert({
          lead_id: lead,
          customer: customer.trim(),
          location,
          items: calc.items,
          item_costs: calc.item_costs,
          note,
        })
        .select("*")
        .single();
      if (error) throw error;
      save(data);
      open();
    } catch {
      fail(
        "Nie potwierdzono zapisu. Sprawdź historię zgłoszenia przed ponowieniem.",
      );
    } finally {
      lock(false);
    }
  }
  const message = error && (
    <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-red-300">
      {error}
    </p>
  );
  const library = (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-2">
        <input
          className={input}
          type="search"
          value={search}
          placeholder="Szukaj w cenniku"
          aria-label="Szukaj w cenniku"
          onChange={(e) => query(e.target.value)}
        />
        <select
          className={input}
          aria-label="Kategoria"
          value={category}
          onChange={(e) => group(e.target.value)}
        >
          <option value="">Wszystkie kategorie</option>
          {groups.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>
      <Button variant="outline" disabled={busy} onClick={() => editor()}>
        <Plus />
        Nowa pozycja
      </Button>
      {!visible.length && (
        <p className={muted}>
          {products.length
            ? "Brak pasujących pozycji."
            : "Dodaj własną cenę zakupu lub stawkę robocizny."}
        </p>
      )}
      {visible.map((p) => (
        <article
          key={p.id}
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
        >
          <div className="min-w-0 break-words">
            <p className={muted}>{p.category}</p>
            <strong>{p.name}</strong>
            <p className="text-primary">
              {money(selling(p))} / {p.unit}
            </p>
            {p.purchase > 0 && (
              <p className={muted}>
                Zakup {money(p.purchase)} · Marża {p.margin / 100}%
              </p>
            )}
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              disabled={busy}
              aria-label={"Edytuj " + p.name}
              onClick={() => editor(p)}
            >
              <Pencil />
            </Button>
            <Button
              variant="ghost"
              disabled={busy}
              aria-label={"Usuń " + p.name}
              onClick={() => remove(p)}
            >
              <Trash2 />
            </Button>
            <Button
              disabled={busy || parts.length >= 60}
              onClick={() => add(p)}
            >
              Dodaj
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
  return (
    <>
      <AdminHeader onLogout={logout} />
      <main className="mx-auto max-w-4xl space-y-5 px-4 py-6 pb-24">
        <Link href="/admin" className={muted}>
          ← Panel MPE
        </Link>
        <h1 className="text-2xl font-semibold">Kalkulator instalacji</h1>
        <div className="flex flex-wrap gap-2">
          {["Wycena", "Baza materiałów i stawek"].map((t, i) => (
            <Button
              key={t}
              variant={catalog === !!i ? "default" : "outline"}
              onClick={() => show(!!i)}
            >
              {t}
            </Button>
          ))}
        </div>
        {!panel && message}
        {!loaded ? (
          error ? (
            <Button onClick={load}>Ponów</Button>
          ) : (
            <p>Ładowanie cennika…</p>
          )
        ) : catalog ? (
          <section className={card}>{library}</section>
        ) : (
          <>
            <section className={card + " space-y-4"}>
              <p className={muted}>Łącznie brutto · PLN</p>
              <p className="break-words text-3xl font-semibold text-primary">
                {calc ? money(calc.gross) : parts.length ? "—" : money(0)}
              </p>
              {calc && (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      Robocizna <strong>{money(calc.labor)}</strong>
                    </div>
                    <div>
                      Materiały <strong>{money(calc.materials)}</strong>
                    </div>
                  </div>
                  <div className="border-t pt-3 text-sm text-muted-foreground">
                    Tylko dla Ciebie · Zakup {money(calc.purchase)} · Różnica na
                    materiałach {money(calc.spread)}
                  </div>
                </>
              )}
              {saved ? (
                <div className="space-y-3">
                  <p role="status" className="text-emerald-400">
                    Wycenę #{saved.number} zapisano w historii zgłoszenia.
                  </p>
                  <PdfButton quote={saved} />
                </div>
              ) : (
                <Button
                  className="h-12 w-full"
                  disabled={!calc || busy}
                  onClick={quote}
                >
                  Przygotuj wycenę dla klienta
                </Button>
              )}
            </section>
            <div className="space-y-3">
              <h2 className="font-semibold">Szybkie stawki robocizny</h2>
              <div className="flex flex-wrap gap-2">
                {presets.map((p) => (
                  <Button
                    variant="outline"
                    key={p[1]}
                    onClick={() => {
                      const match = products.find(
                        (r) =>
                          r.name === p[0] &&
                          r.category === "Robocizna" &&
                          r.unit === p[1],
                      );
                      if (match) add(match);
                      else editor(undefined, p);
                    }}
                  >
                    + {p[0]} / {p[1]}
                  </Button>
                ))}
              </div>
              <p className={muted}>
                Wybierz stawkę za punkt lub m². Jeśli stawki obejmują ten sam
                zakres, dodaj tylko jedną.
              </p>
            </div>
            {parts.map(({ product: p, quantity }, i) => {
              const row = result([parts[i]]).data;
              const n = decimal(quantity);
              return (
                <article className={card + " space-y-3"} key={p.id + "-" + i}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 break-words">
                      <strong>{p.name}</strong>
                      <p className={muted}>
                        {money(selling(p))} / {p.unit}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      aria-label={"Usuń pozycję " + (i + 1)}
                      onClick={() => patch(i)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        aria-label="Zmniejsz ilość"
                        disabled={!(n > 100)}
                        onClick={() => patch(i, String((n - 100) / 100))}
                      >
                        <Minus />
                      </Button>
                      <input
                        className="w-24 rounded-lg border bg-background p-2 text-center text-base"
                        aria-label={"Ilość " + p.name}
                        inputMode="decimal"
                        value={quantity}
                        onChange={(e) => patch(i, e.target.value)}
                      />
                      <Button
                        variant="outline"
                        aria-label="Zwiększ ilość"
                        onClick={() => patch(i, String(((n || 0) + 100) / 100))}
                      >
                        <Plus />
                      </Button>
                      <span className={muted}>{p.unit}</span>
                    </div>
                    <strong>{row ? money(row.gross) : "—"}</strong>
                  </div>
                </article>
              );
            })}
            {parts.length > 0 && warning && (
              <p role="alert" className="text-orange-300">
                {warning}
              </p>
            )}
            <Button
              className="h-12 w-full"
              variant="outline"
              disabled={parts.length >= 60}
              onClick={() => open("pick")}
            >
              <Plus />
              Dodaj z cennika lub utwórz pozycję
            </Button>
            <p className={muted}>
              Kalkulacja pozostaje w tej karcie do jej zamknięcia. Zmiany w
              cenniku dotyczą kolejnych dodawanych pozycji.
            </p>
            {parts.length > 0 && (
              <Button
                variant="ghost"
                onClick={() => {
                  if (
                    confirm(
                      "Wyczyścić kalkulator? Zapisane wyceny pozostaną w historii.",
                    )
                  ) {
                    setParts([]);
                    save(undefined);
                  }
                }}
              >
                Wyczyść kalkulator
              </Button>
            )}
          </>
        )}
      </main>
      <AdminDrawer
        open={!!panel}
        onClose={() => open()}
        title={
          panel === "pick"
            ? "Cennik"
            : panel === "quote"
              ? "Wycena dla klienta"
              : edit
                ? "Edytuj pozycję"
                : "Nowa pozycja"
        }
        description={
          panel === "quote"
            ? "Do PDF trafią wyłącznie ceny sprzedaży."
            : "Ceny jednostkowe brutto w złotych."
        }
        busy={busy}
        dirty={dirty}
        scrollKey={panel}
        footer={
          panel === "edit" ? (
            <div className="flex flex-wrap gap-2">
              <Button
                disabled={!valid || busy || parts.length >= 60}
                onClick={() => store(true)}
              >
                Zapisz i dodaj
              </Button>
              <Button
                variant="outline"
                disabled={!valid || busy}
                onClick={() => store(false)}
              >
                Tylko zapisz
              </Button>
            </div>
          ) : panel === "quote" ? (
            <Button
              form="quote"
              type="submit"
              className="h-12 w-full"
              disabled={busy || !lead || !customer.trim()}
            >
              Zapisz wycenę · {calc && money(calc.gross)}
            </Button>
          ) : undefined
        }
      >
        {message}
        {panel === "pick" ? (
          library
        ) : panel === "edit" ? (
          <fieldset
            disabled={busy}
            onChange={() => change(true)}
            className="min-w-0 space-y-4 [&_label]:block"
          >
            <label>
              Kategoria
              <select
                className={input}
                value={kind}
                onChange={(e) => choose(e.target.value)}
              >
                {groups.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
            <label>
              Nazwa na wycenie
              <input
                className={input}
                maxLength={120}
                value={label}
                placeholder={
                  labor ? "np. Montaż rozdzielnicy" : "np. Przewód YDYp 3×1,5"
                }
                onChange={(e) => setLabel(e.target.value)}
              />
            </label>
            <label>
              Jednostka
              <select
                className={input}
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                {units.map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </label>
            <label>
              {labor ? "Stawka" : "Cena zakupu"} za {unit} (zł)
              <input
                className={input}
                inputMode="decimal"
                value={amount}
                placeholder="0,00"
                onChange={(e) => price(e.target.value)}
              />
            </label>
            {!labor && (
              <label>
                Marża w cenie sprzedaży (%)
                <input
                  className={input}
                  inputMode="decimal"
                  value={percent}
                  onChange={(e) => margin(e.target.value)}
                />
                <span className={muted}>
                  Przy zakupie za 80 zł i marży 20% sprzedaż wynosi 100 zł.
                </span>
              </label>
            )}
            <div className={card}>
              Cena sprzedaży{" "}
              <strong className="text-primary">
                {valid ? money(selling(draft)) : "—"}
              </strong>
            </div>
            {!valid && (
              <p className={muted}>
                Wpisz nazwę i dodatnią cenę. Marża od 0 do 99,99%. Użyj do dwóch
                miejsc po przecinku.
              </p>
            )}
          </fieldset>
        ) : (
          panel === "quote" && (
            <form
              id="quote"
              onSubmit={submit}
              onChange={() => change(true)}
              className="space-y-4 [&_label]:block"
            >
              <label>
                Zgłoszenie
                <select
                  className={input}
                  required
                  disabled={busy}
                  value={lead}
                  onChange={(e) => {
                    const c = contacts.find((r) => r.id === e.target.value);
                    select(c?.id || "");
                    name(c?.name.slice(0, 160) || "");
                    place(c?.location?.slice(0, 180) || "");
                  }}
                >
                  <option value="">Wybierz zgłoszenie</option>
                  {contacts.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} · {datePL(c.created_at)} · {c.location}
                    </option>
                  ))}
                </select>
              </label>
              {!busy && !contacts.length && (
                <p>Do zapisania wyceny potrzebne jest aktywne zgłoszenie.</p>
              )}
              <label>
                Klient
                <input
                  className={input}
                  value={customer}
                  required
                  maxLength={160}
                  onChange={(e) => name(e.target.value)}
                />
              </label>
              <label>
                Miejsce realizacji
                <input
                  className={input}
                  maxLength={180}
                  value={location}
                  onChange={(e) => place(e.target.value)}
                />
              </label>
              <label>
                Uwagi dla klienta
                <textarea className={input} name="note" maxLength={350} />
              </label>
              {calc?.items.map((item, i) => (
                <div key={i} className="break-words border-t pt-2">
                  {item.name}
                  <p className={muted}>
                    {item.qty / 100} {item.unit} × {money(item.price)}
                  </p>
                </div>
              ))}
            </form>
          )
        )}
      </AdminDrawer>
    </>
  );
}
