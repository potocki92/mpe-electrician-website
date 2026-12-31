"use client";
import { useState } from "react";
import { AdminDrawer } from "../AdminDrawer";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import {
  inventory,
  kinds,
  symbols,
  planKey,
  type Kind,
  type Floor,
  type Mark,
} from "@/lib/plan";
import { PrivateImage } from "./media";
type Suggestion = {
  x: number;
  y: number;
  kind: Kind;
  room: string;
  circuit: string;
  uncertain: boolean;
  checked: boolean;
};
async function preview(project: string, id: string, file?: File) {
  const blob =
    file ||
    (
      await createClient()
        .storage.from("mpe-plans")
        .download(planKey(project, id))
    ).data;
  if (!blob) throw Error("Nie można pobrać rzutu.");
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 2048 / Math.max(img.width, img.height));
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Brak pamięci na obraz.");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.88);
  } finally {
    URL.revokeObjectURL(url);
  }
}
const field = "w-full rounded-xl border bg-background p-2 text-base";
export function Assistant({
  project,
  floors,
  floor,
  file,
  close,
  apply,
}: {
  project: string;
  floors: Floor[];
  floor: Floor;
  file?: File;
  close: () => void;
  apply: (marks: Mark[]) => void;
}) {
  const [question, ask] = useState("");
  const [prices, price] = useState(false);
  const [image, include] = useState(false);
  const [busy, lock] = useState(false);
  const [error, warn] = useState("");
  const [answer, show] = useState("");
  const [points, set] = useState<Suggestion[]>([]);
  const selected = points.filter((p) => p.checked);
  function patch(index: number, changes: Partial<Suggestion>) {
    set(points.map((p, i) => (i === index ? { ...p, ...changes } : p)));
  }
  async function run(scan: boolean) {
    if (
      busy ||
      (points.length &&
        !confirm("Zastąpić poprzednie propozycje po otrzymaniu wyniku?"))
    )
      return;
    lock(true);
    warn("");
    try {
      const context = JSON.stringify({
        current: floor.name,
        floors: floors.map(inventory),
        devices: floors[0].cabinet?.devices.map(
          ({ type, name, circuit, row, width }) => ({
            type,
            name,
            circuit,
            rail: row + 1,
            width,
          }),
        ),
      });
      const response = await fetch("/api/admin/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project,
          question: scan
            ? "Rozpoznaj legendę, pomieszczenia i punkty elektryczne. Zaproponuj punkty widoczne na rzucie, wskaż wątpliwości i opisz zakres analizy."
            : question,
          context,
          prices: !scan && prices,
          image:
            (scan || image) && floor.image
              ? await preview(project, floor.image, file)
              : undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw Error(data.error || "Błąd usługi AI.");
      show(data.answer);
      set(data.points.map((p: Suggestion) => ({ ...p, checked: false })));
    } catch (e) {
      warn(e instanceof Error ? e.message : "Błąd połączenia.");
    } finally {
      lock(false);
    }
  }
  return (
    <AdminDrawer
      open
      title="Asystent projektu"
      description={floor.name}
      onClose={close}
      busy={busy}
      dirty={!!points.length}
      footer={
        points.length > 0 ? (
          <Button
            className="w-full h-12"
            disabled={!selected.length || busy}
            onClick={() =>
              apply(
                selected.map((p) => ({
                  id: crypto.randomUUID(),
                  ai: true,
                  kind: p.kind,
                  path: [{ x: p.x, y: p.y }],
                  room: p.room.trim(),
                  note: p.uncertain ? "AI · sprawdź położenie i symbol" : "",
                  wire: "",
                  height: "",
                  circuit: p.circuit.trim().toUpperCase(),
                })),
              )
            }
          >
            Dodaj zaznaczone ({selected.length})
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-4 text-sm">
        <details className="rounded-xl border p-3">
          <summary className="cursor-pointer">
            Zestawienie piętra · bez AI
          </summary>
          {inventory(floor).items.map((item, i) => (
            <p key={i} className="mt-2">
              {item.slice(0, -1).filter(Boolean).join(" · ")} × {item.at(-1)}
            </p>
          ))}
          {!floor.marks.length && <p>Brak punktów i tras.</p>}
        </details>
        <p className="text-muted-foreground">
          Pytanie, zestawienie pięter i opisy aparatów trafią do OpenAI przez
          Vercel. Analiza wysyła też obraz bieżącej kondygnacji. Usuń wcześniej
          dane osobowe z rzutu. Zapytania mogą generować koszty.
        </p>
        <Button
          className="w-full"
          disabled={busy || !floor.image}
          onClick={() => run(true)}
        >
          Analizuj projekt z AI
        </Button>
        {!floor.image && (
          <p>
            Dodaj PDF lub obraz w ustawieniach kondygnacji, aby rozpoznać
            symbole.
          </p>
        )}
        <textarea
          className={field}
          rows={3}
          maxLength={900}
          placeholder="Ile gniazd jest w kuchni? Które punkty nie mają obwodu?"
          value={question}
          onChange={(e) => ask(e.target.value)}
        />
        {floor.image && (
          <label className="block">
            <input
              type="checkbox"
              checked={image}
              onChange={(e) => include(e.target.checked)}
            />{" "}
            Dołącz rzut do pytania, np. aby dodać punkty
          </label>
        )}
        <label className="block">
          <input
            type="checkbox"
            checked={prices}
            onChange={(e) => price(e.target.checked)}
          />{" "}
          Dołącz ceny sprzedaży z katalogu (do 250 pozycji)
        </label>
        <Button
          className="w-full"
          variant="outline"
          disabled={busy || !question.trim()}
          onClick={() => run(false)}
        >
          Zapytaj AI
        </Button>
        {busy && <p role="status">Analizuję projekt…</p>}
        {error && <p role="alert">{error}</p>}
        {answer && (
          <>
            <p className="whitespace-pre-wrap break-words rounded-xl bg-muted p-3">
              {answer}
            </p>
            <p>Sprawdź wynik i obliczenia. AI może się mylić.</p>
          </>
        )}
        {!!points.length && (
          <>
            <p>
              Porównaj numery z rzutem. Pomarańczowe propozycje są niepewne.
              Sprawdź duplikaty. Po dodaniu możesz przesunąć punkty i użyć
              „Zapisz”.
            </p>
            {floor.image && (
              <div data-vaul-no-drag className="overflow-auto max-h-[45dvh]">
                <div
                  className="relative bg-white min-w-[700px]"
                  style={{ aspectRatio: floor.ratio }}
                >
                  <PrivateImage
                    project={project}
                    id={floor.image}
                    file={file}
                    alt="Rzut z propozycjami"
                  />
                  {points.map((p, i) => (
                    <button
                      key={i}
                      className={
                        "absolute -translate-x-1/2 -translate-y-1/2 rounded-full size-6 text-xs text-white " +
                        (p.checked
                          ? "bg-green-700"
                          : p.uncertain
                            ? "bg-orange-700"
                            : "bg-blue-700")
                      }
                      style={{ left: p.x * 100 + "%", top: p.y * 100 + "%" }}
                      onClick={() =>
                        document
                          .getElementById("proposal-" + i)
                          ?.scrollIntoView({ block: "center" })
                      }
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <Button
              variant="outline"
              onClick={() =>
                set(points.map((p) => ({ ...p, checked: !p.uncertain })))
              }
            >
              Zaznacz tylko pewne
            </Button>
            {points.map((p, i) => (
              <div
                id={"proposal-" + i}
                key={i}
                className="space-y-2 border-t pt-3"
              >
                <label>
                  <input
                    type="checkbox"
                    checked={p.checked}
                    onChange={(e) => patch(i, { checked: e.target.checked })}
                  />{" "}
                  {i + 1}. {p.uncertain ? "Niepewny symbol" : "Propozycja"}
                </label>
                <select
                  aria-label="Rodzaj"
                  className={field}
                  value={p.kind}
                  onChange={(e) => patch(i, { kind: e.target.value as Kind })}
                >
                  {kinds.map((k) => (
                    <option key={k} value={k}>
                      {symbols[k][0]}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className={field}
                    placeholder="Pomieszczenie"
                    value={p.room}
                    onChange={(e) => patch(i, { room: e.target.value })}
                  />
                  <input
                    className={field}
                    placeholder="Obwód"
                    value={p.circuit}
                    onChange={(e) => patch(i, { circuit: e.target.value })}
                  />
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </AdminDrawer>
  );
}
