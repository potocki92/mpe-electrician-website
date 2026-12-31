"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Review } from "@/lib/review";
import { downloadQuote } from "@/lib/quote-pdf";
import { money, total, line } from "@/lib/work";
import { Button } from "@/components/ui/button";
export default function Investment() {
  const [review, set] = useState<Review>();
  const [text, write] = useState("");
  const [ticket, key] = useState("");
  const [msg, say] = useState("Otwieram dokumentację…");
  const [busy, lock] = useState(false);
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!/^[a-f0-9-]{36}$/.test(id)) {
      say("Otwórz pełny link od wykonawcy.");
      return;
    }
    history.replaceState(null, "", location.pathname);
    key(id);
    void createClient()
      .rpc("mpe_view_review", { ticket: id })
      .then(({ data, error }) => {
        if (error || !data)
          say("Link jest nieaktywny lub nie udało się pobrać dokumentacji.");
        else {
          set(data);
          say("");
        }
      });
  }, []);
  async function reply(choice: "approved" | "changes") {
    if (
      !review ||
      busy ||
      !confirm("Wysłać odpowiedź? Tę wersję można ocenić tylko raz.")
    )
      return;
    lock(true);
    const { data, error } = await createClient().rpc("mpe_reply_review", {
      ticket,
      choice,
      commentary: text.trim(),
    });
    if (error || !data)
      say(
        "Nie zapisano odpowiedzi. Sprawdź ważność linku lub otwórz go ponownie.",
      );
    else {
      set({ ...review, decision: choice, feedback: text });
      say("Odpowiedź zapisana.");
    }
    lock(false);
  }
  const q = review?.snapshot.quote;
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-5 pb-20">
      <p className="font-bold tracking-widest text-primary">
        MPE · INSTALACJE ELEKTRYCZNE
      </p>
      <h1 className="text-3xl font-semibold">
        Twój projekt {review && "· wersja " + review.revision}
      </h1>
      {review && (
        <>
          {review.snapshot.pages.map((p, i) => (
            <section className="space-y-3" key={i}>
              <h2 className="text-xl">{p.name}</h2>
              <img className="rounded-xl w-full" src={p.image} alt={p.name} />
              <p className="text-sm">{p.legend.join(" • ")}</p>
              <a
                className="underline"
                href={p.image}
                download={"MPE-rzut-" + (i + 1) + ".jpg"}
              >
                Pobierz rzut
              </a>
            </section>
          ))}
          {q && (
            <section className="border-y space-y-3 py-5">
              <h2 className="text-xl">Wycena · {money(total(q.items))}</h2>
              {q.items.map((item, i) => (
                <p key={i}>
                  {item.name} · {item.qty / 100} {item.unit} ×{" "}
                  {money(item.price)} = {money(line(item))}
                </p>
              ))}
              <Button
                onClick={() =>
                  downloadQuote(q).catch(() => say("Nie udało się pobrać PDF."))
                }
              >
                Pobierz wycenę PDF
              </Button>
            </section>
          )}
          {review.decision ? (
            <div>
              <b>
                {review.decision === "approved"
                  ? "Zaakceptowano rozmieszczenie"
                  : "Zgłoszono poprawki"}
              </b>
              <p className="break-words">{review.feedback}</p>
            </div>
          ) : (
            <>
              <p>
                Odpowiedź dotyczy rozmieszczenia punktów i tras. Nie oznacza
                zamówienia usługi.
              </p>
              <textarea
                placeholder="Opisz poprawki, np. przesunięcie gniazda w kuchni"
                className="w-full rounded-xl bg-background border p-3"
                rows={4}
                maxLength={2000}
                value={text}
                onChange={(e) => write(e.target.value)}
              />
              <div className="flex flex-wrap gap-3">
                <Button
                  disabled={busy || !!text.trim()}
                  onClick={() => reply("approved")}
                >
                  Akceptuję rozmieszczenie
                </Button>
                <Button
                  disabled={busy || !text.trim()}
                  variant="outline"
                  onClick={() => reply("changes")}
                >
                  Zgłoś poprawki
                </Button>
              </div>
            </>
          )}
        </>
      )}
      <p role="status">{msg}</p>
    </main>
  );
}
