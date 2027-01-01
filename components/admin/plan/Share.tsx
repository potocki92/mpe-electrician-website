"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { type Floor, symbols } from "@/lib/plan";
import { type Snapshot } from "@/lib/review";
import { money, total } from "@/lib/work";
import { planQuote } from "./Worksite";
import { AdminDrawer } from "../AdminDrawer";
import { Button } from "@/components/ui/button";
import { loadPlanImage } from "./media";
async function render(project: string, f: Floor) {
  const canvas = document.createElement("canvas");
  const w = (canvas.width = Math.round(2000 * Math.min(f.ratio, 1)));
  const h = (canvas.height = Math.round(2000 * Math.min(1 / f.ratio, 1)));
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, w, h);
  if (f.drawing || f.image) {
    const data = f.drawing
      ? new Blob([f.drawing.svg], {type:"image/svg+xml"})
      : await loadPlanImage(project, f.image!);
    const url = URL.createObjectURL(data);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      ctx.drawImage(img, 0, 0, w, h);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  const legend = new Set<string>();
  for (const m of [...f.marks].sort((a, b) => b.path.length - a.path.length)) {
    const [name, color, code] = symbols[m.kind];
    const p = m.path[0];
    if (!p) continue;
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    if (m.path.length > 1) {
      ctx.beginPath();
      ctx.moveTo(p.x * w, p.y * h);
      for (const v of m.path.slice(1)) ctx.lineTo(v.x * w, v.y * h);
      ctx.stroke();
      legend.add("Trasa · " + name);
    } else {
      legend.add(code + " · " + name);
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, 17, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 17px sans-serif";
      ctx.fillText(code, p.x * w, p.y * h);
      if (f.drawing && m.circuit) {
        ctx.fillStyle = "#182d35";
        ctx.font = "bold 14px sans-serif";
        ctx.fillText(m.circuit, p.x * w, p.y * h + 26);
      }
    }
  }
  const image = canvas.toDataURL("image/jpeg", 0.88);
  canvas.width = 0;
  if (!image.startsWith("data:image/jpeg"))
    throw Error("Błąd generowania podglądu.");
  return { name: f.name, image, legend: [...legend] };
}
type Entry = {
  id: string;
  access_key: string;
  revision: number;
  expires_at: string;
  revoked: boolean;
  decision: string | null;
  feedback: string | null;
};
const link = (r: Entry) => location.origin + "/inwestycja#" + r.access_key;
export function Share({
  floors,
  project,
  rev,
  changed,
  close,
}: {
  floors: Floor[];
  project: string;
  rev: number;
  changed: boolean;
  close: () => void;
}) {
  const [entries, set] = useState<Entry[]>([]);
  const [busy, lock] = useState(false);
  const [msg, say] = useState("");
  const [snapshot, preview] = useState<Snapshot>();
  const [include, check] = useState(false);
  const quote = planQuote(floors, rev);
  async function refresh() {
    const { data, error } = await createClient()
      .from("mpe_plan_reviews")
      .select("id,access_key,revision,expires_at,revoked,decision,feedback")
      .eq("project_id", project)
      .order("created_at", { ascending: false });
    if (error) say("Nie udało się pobrać odpowiedzi.");
    else set(data || []);
  }
  useEffect(() => {
    void refresh();
  }, [project]);
  async function perform(task: () => Promise<void>) {
    lock(true);
    say("");
    try {
      await task();
    } catch (e) {
      say(e instanceof Error ? e.message : "Operacja nie powiodła się.");
    } finally {
      lock(false);
    }
  }
  return (
    <AdminDrawer
      title="Panel klienta"
      description={"Wersja " + rev + " · podgląd i odpowiedzi"}
      open
      onClose={close}
      busy={busy}
    >
      <div className="space-y-4 text-sm">
        <p>
          Każdy z linkiem może zobaczyć kopię projektu i raz odpowiedzieć. Link
          wygasa po 14 dniach. Sprawdź dane na rzutach przed udostępnieniem.
          Nowy link nie unieważnia starych.
        </p>
        {changed ? (
          <p>Najpierw zapisz zmiany na planie.</p>
        ) : !snapshot ? (
          <>
            <label className="block">
              <input
                type="checkbox"
                disabled={!quote}
                checked={include}
                onChange={(e) => check(e.target.checked)}
              />{" "}
              {quote
                ? "Dołącz wycenę · " + money(total(quote.items))
                : "Uzupełnij wycenę, aby ją dołączyć"}
            </label>
            <Button
              disabled={busy}
              onClick={() =>
                perform(async () => {
                  const pages: Snapshot["pages"] = [];
                  for (const f of floors) {
                    pages.push(await render(project, f));
                    if (JSON.stringify(pages).length > 5500000)
                      throw Error(
                        "Podgląd przekracza limit 5,5 MB. Zmniejsz rozmiar rzutów.",
                      );
                  }
                  preview({ pages, quote: include ? quote : undefined });
                })
              }
            >
              Przygotuj podgląd
            </Button>
          </>
        ) : (
          <>
            {snapshot.pages.map((p, i) => (
              <div key={i}>
                {p.name}
                <img src={p.image} alt={p.name} />
                {p.legend.join(" • ")}
              </div>
            ))}
            {snapshot.quote && (
              <p>Wycena · {money(total(snapshot.quote.items))}</p>
            )}
            <Button
              disabled={busy}
              onClick={() =>
                perform(async () => {
                  const { error } = await createClient()
                    .from("mpe_plan_reviews")
                    .insert({ project_id: project, revision: rev, snapshot });
                  if (error)
                    throw Error(
                      "Nie utworzono linku. Sprawdź rozmiar dokumentacji.",
                    );
                  preview(undefined);
                  say("Link gotowy. Skopiuj go z listy poniżej.");
                  await refresh();
                })
              }
            >
              Utwórz prywatny link
            </Button>
            <Button variant="outline" onClick={() => preview(undefined)}>
              Wróć
            </Button>
          </>
        )}
        {busy && <p>Przetwarzanie…</p>}
        {msg && <p role="status">{msg}</p>}
        <Button variant="outline" disabled={busy} onClick={refresh}>
          Odśwież odpowiedzi
        </Button>
        {entries.map((r) => {
          const active = !r.revoked && Date.parse(r.expires_at) > Date.now();
          return (
            <div key={r.id} className="border-t pt-3 space-y-2 break-words">
              <b>
                Wersja {r.revision} ·{" "}
                {r.decision === "approved"
                  ? "Zaakceptowana"
                  : r.decision === "changes"
                    ? "Zgłoszono poprawki"
                    : "Bez odpowiedzi"}
              </b>
              <p>{r.feedback}</p>
              <p>
                {active
                  ? "Dostęp do " +
                    new Date(r.expires_at).toLocaleString("pl-PL")
                  : "Link nieaktywny"}
              </p>
              {active && (
                <>
                  <input
                    aria-label="Prywatny link"
                    className="w-full border rounded p-2"
                    readOnly
                    value={link(r)}
                    onFocus={(e) => e.target.select()}
                  />
                  <Button
                    disabled={busy}
                    onClick={() =>
                      perform(async () => {
                        await navigator.clipboard.writeText(link(r));
                        say("Skopiowano.");
                      })
                    }
                  >
                    Kopiuj link
                  </Button>{" "}
                  <Button
                    disabled={busy}
                    variant="outline"
                    onClick={() =>
                      perform(async () => {
                        if (!confirm("Wyłączyć dostęp przez ten link?")) return;
                        const { error } = await createClient()
                          .from("mpe_plan_reviews")
                          .update({ revoked: true })
                          .eq("id", r.id)
                          .select("id")
                          .single();
                        if (error) throw Error("Nie udało się wyłączyć linku.");
                        await refresh();
                      })
                    }
                  >
                    Wyłącz dostęp
                  </Button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </AdminDrawer>
  );
}

