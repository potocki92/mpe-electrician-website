"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { type Report, briefing, amount } from "@/lib/nuna";
const card = "min-w-0 space-y-3 rounded-2xl border bg-card p-4 sm:p-5";
const instructions =
  "Jesteś Nuną, asystentką MPE Instalacje. Odpowiadaj po polsku. Na pytania o firmę sprawdzaj bieżące dane przez połączenie Supabase, projekt yzjdicmrawdujkhtlnhj, widok public.mpe_nuna_report. Raport jest tylko do odczytu. Kwoty i ilości w bazie podziel przez 100, a w skopiowanym raporcie są już przeliczone. Czas Europe/Warsaw. Oddzielaj PLN od EUR i saldo przepływów od zysku. Wskaż braki w danych. Nie cytuj danych osobowych. Zmiany wprowadzaj tylko na wyraźne polecenie i po potwierdzeniu zakresu. Jeśli nie masz dostępu do raportu, poproś o jego wklejenie z zakładki Nuna AI.";
export function Handoff({ text }: { text: string }) {
  const [question, ask] = useState(
    "Co wymaga dziś mojej uwagi i w jakiej kolejności mam się tym zająć?",
  );
  const [notice, say] = useState("");
  const [manual, show] = useState("");
  const content = question.trim() + "\n\n" + text;
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      say("Skopiowano. Otwórz ChatGPT i wklej tekst.");
      show("");
    } catch {
      say("Zaznacz i skopiuj tekst poniżej.");
      show(value);
    }
  }
  return (
    <div className={card}>
      <h2 className="font-semibold">Zapytaj Nunę w ChatGPT</h2>
      <p className="text-sm text-muted-foreground">
        Panel liczy raport bez płatnego API. Samo otwarcie czatu nie przekazuje
        danych. Wklej wybrany tekst w rozmowie.
      </p>
      <textarea
        aria-label="Pytanie do Nuny"
        className="w-full rounded-xl border bg-background p-3 text-base"
        rows={3}
        value={question}
        onChange={(e) => {
          ask(e.target.value);
          say("");
          show("");
        }}
      />
      <details>
        <summary className="cursor-pointer">
          Sprawdź treść przed skopiowaniem
        </summary>
        <p className="whitespace-pre-wrap break-words py-3 text-sm">
          {content}
        </p>
      </details>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => copy(content)}>Kopiuj pytanie i raport</Button>
        <Button variant="outline" asChild>
          <a
            href="https://chatgpt.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Otwórz ChatGPT ↗
          </a>
        </Button>
      </div>
      <details>
        <summary className="cursor-pointer text-sm">
          Instrukcje do projektu „Nuna – MPE Instalacje”
        </summary>
        <p className="py-2 text-sm">{instructions}</p>
        <Button variant="outline" onClick={() => copy(instructions)}>
          Kopiuj instrukcje
        </Button>
      </details>
      <p role="status">{notice}</p>
      {manual && (
        <textarea
          readOnly
          value={manual}
          rows={7}
          className="w-full bg-background"
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  );
}
export function Nuna() {
  const [report, set] = useState<Report>();
  const [error, warn] = useState(false);
  const [busy, lock] = useState(false);
  async function refresh() {
    lock(true);
    warn(false);
    try {
      const { data, error } = await createClient()
        .from("mpe_nuna_report")
        .select("*")
        .single();
      if (error || !data) throw Error();
      set(data as Report);
    } catch {
      warn(true);
    } finally {
      lock(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  const view = report && briefing(report);
  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 pb-32">
      <div className="flex justify-between items-center">
        <Link href="/admin">← Pulpit</Link>
        <Button variant="outline" disabled={busy} onClick={refresh}>
          {busy ? "Pobieram…" : "Odśwież"}
        </Button>
      </div>
      <div>
        <h1 className="text-3xl font-semibold">Nuna AI</h1>
        <p className="text-sm text-muted-foreground">
          MPE · raport firmy{" "}
          {report && report.refreshed.slice(0, 16).replace("T", " ")} · czas
          polski
        </p>
      </div>
      {error && (
        <p role="alert">
          Nie udało się odświeżyć raportu. Sprawdź dostęp i ponów próbę.
        </p>
      )}
      {report && view && (
        <>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            {[
              ["Klienci", report.clients, "/admin?view=clients"],
              ["Aktywne projekty", view.active, "/admin?view=projects"],
              ["Przyjęte wyceny", report.accepted_quotes, "/admin/kalendarz"],
              ["Do kupienia", amount(view.cost), "/admin/realizacja?tab=buy"],
            ].map(([label, v, url]) => (
              <Link className={card} href={String(url)} key={label}>
                <p className="text-sm text-muted-foreground">{label}</p>
                <strong className="block text-xl break-words">{v}</strong>
              </Link>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <section className={card}>
              <h2 className="font-semibold">Wymaga uwagi</h2>
              {view.alerts.length ? (
                view.alerts.map((x) => (
                  <p className="border-l-2 border-primary pl-3" key={x}>
                    {x}
                  </p>
                ))
              ) : (
                <p>Brak alertów.</p>
              )}
              <Link
                className="block text-primary"
                href="/admin/realizacja?tab=buy"
              >
                Lista zakupów →
              </Link>
            </section>
            <section className={card}>
              <h2 className="font-semibold">Najbliższe 7 dni</h2>
              {view.agenda.length ? (
                view.agenda.map((x, i) => (
                  <p key={i} className="text-sm">
                    {x}
                  </p>
                ))
              ) : (
                <p>Brak zaplanowanych prac i wizyt.</p>
              )}
              <Link className="block text-primary" href="/admin/kalendarz">
                Kalendarz →
              </Link>
            </section>
          </div>
          <section className={card}>
            <h2 className="font-semibold">Przepływy od początku miesiąca</h2>
            {report.finances.map((f) => (
              <div
                key={f.currency}
                className="grid grid-cols-2 gap-3 border-t pt-3 sm:grid-cols-4"
              >
                {[
                  ["Wpływy", f.received],
                  ["Wydatki", f.expenses],
                  ["Saldo", f.received - f.expenses],
                  ["Należności ogółem", f.due],
                ].map(([label, n]) => (
                  <div className="min-w-0 break-words" key={label}>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <b>{amount(Number(n), f.currency)}</b>
                  </div>
                ))}
              </div>
            ))}
            <Link className="block text-primary" href="/admin/finanse">
              Finanse →
            </Link>
          </section>
          <section className={card}>
            <h2 className="font-semibold">Postęp prac</h2>
            {view.projects.map((x, i) => {
              const p = report.projects[i];
              return (
                <div key={i}>
                  <p>{x}</p>
                  {p.total > 0 && (
                    <progress
                      value={p.done}
                      max={p.total}
                      className="w-full accent-yellow-500"
                    />
                  )}
                </div>
              );
            })}
            {!view.projects.length && <p>Nie dodano jeszcze projektów.</p>}
            <Link className="block text-primary" href="/admin?view=projects">
              Projekty →
            </Link>
          </section>
          <Handoff text={view.text} />
        </>
      )}
    </main>
  );
}
