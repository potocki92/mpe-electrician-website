"use client";
import { useState } from "react";
import { AdminDrawer } from "../AdminDrawer";
import { Button } from "@/components/ui/button";
import { fits, type Floor, type Cabinet, type Device } from "@/lib/plan";

const presets = { FR: 4, SPD: 4, RCD: 2, MCB: 1, RCBO: 2, KNX: 4, Inny: 1 };
const field = "w-full rounded-xl border bg-background p-2 text-base";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export function CabinetView({
  floors,
  close,
  apply,
  jump,
}: {
  floors: Floor[];
  close: () => void;
  apply: (c: Cabinet) => void;
  jump: (floor: string, circuit: string) => void;
}) {
  const initial = floors[0].cabinet;
  const [c, set] = useState<Cabinet>(
    initial || { rows: 3, cols: 18, devices: [] },
  );
  const [draft, edit] = useState<Device>();
  const [error, warn] = useState("");
  const dirty =
    !!draft || (!!initial && initial !== c) || (!initial && !!c.devices.length);
  const circuits = Array.from(
    new Set(
      floors.flatMap((f) => f.marks.map((m) => m.circuit)).filter(Boolean),
    ),
  ).sort((a,b)=>a.localeCompare(b,"pl",{numeric:true}));
  function resize(next: Cabinet) {
    if (next.devices.every((d) => fits(next, d))) {
      set(next);
      warn("");
    } else
      warn(
        "Przenieś aparaty poza usuwanymi modułami przed zmniejszeniem obudowy.",
      );
  }
  function save() {
    if (!draft || !fits(c, draft)) return;
    set({
      ...c,
      devices: [...c.devices.filter((d) => d.id !== draft.id), draft],
    });
    edit(undefined);
  }
  const used = c.devices.reduce((n, d) => n + d.width, 0);
  const existing = c.devices.find((d) => d.id === draft?.id);
  return (
    <AdminDrawer
      open
      title="Rozdzielnica"
      description="Wspólna dla wszystkich kondygnacji"
      onClose={close}
      dirty={dirty}
      footer={
        <Button
          disabled={!!draft}
          className="w-full h-12"
          onClick={() => apply(c)}
        >
          Zastosuj układ na planie
        </Button>
      }
    >
      <div className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <label>
            Szyny DIN
            <select
              disabled={!!draft}
              className={field}
              value={c.rows}
              onChange={(e) => resize({ ...c, rows: +e.target.value })}
            >
              {range(12).map((i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </select>
          </label>
          <label>
            Moduły na szynie
            <select
              disabled={!!draft}
              className={field}
              value={c.cols}
              onChange={(e) => resize({ ...c, cols: +e.target.value })}
            >
              {[8, 12, 18, 24, 36].map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
        </div>
        {error && <p role="alert">{error}</p>}
        <div className="flex justify-between font-medium">
          <span>
            {used} / {c.rows * c.cols} modułów
          </span>
          <span className="text-primary">{c.rows * c.cols - used} wolnych</span>
        </div>
        <p>
          {draft
            ? "Wskaż wolne miejsce, aby przesunąć aparat."
            : "Dotknij wolnego modułu, aby wstawić aparat, lub zajętego, aby go edytować."}
        </p>
        <div
          data-vaul-no-drag
          className="overflow-auto max-h-[34dvh] rounded-xl border bg-muted p-2"
        >
          {range(c.rows).map((row) => (
            <div key={row} style={{ minWidth: c.cols * 36 }}>
              <p className="py-1 text-xs font-bold">DIN {row + 1}</p>
              <div
                className="grid gap-px"
                style={{
                  gridTemplateColumns: "repeat(" + c.cols + ",minmax(0,1fr))",
                }}
              >
                {range(c.cols).map((start) => {
                  const d = c.devices.find(
                    (x) =>
                      x.row === row &&
                      start >= x.start &&
                      start < x.start + x.width,
                  );
                  if (d && d.start !== start) return null;
                  const active =
                    draft && draft.row === row && draft.start === start;
                  return (
                    <button
                      key={start}
                      style={{ gridColumn: "span " + (d?.width || 1) }}
                      aria-label={`Szyna ${row + 1}, moduł ${start + 1} ${d?.type || "wolny"}`}
                      className={
                        "h-16 truncate rounded border text-[10px] " +
                        (active
                          ? "bg-primary text-primary-foreground"
                          : d
                            ? "bg-slate-100 text-slate-950"
                            : "bg-background")
                      }
                      disabled={!!d && !!draft && draft.id !== d.id}
                      onClick={() => {
                        warn("");
                        edit(
                          d || {
                            ...(draft || {
                              id: crypto.randomUUID(),
                              type: "MCB",
                              width: 1,
                              circuit: "",
                              name: "",
                            }),
                            row,
                            start,
                          },
                        );
                      }}
                    >
                      {start + 1}
                      <br />
                      <b>{d?.type || "+"}</b>
                      <br />
                      {d?.circuit || d?.name || " "}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {draft && (
          <div className="space-y-3 rounded-xl border p-3">
            <b>
              DIN {draft.row + 1} · moduł {draft.start + 1}
            </b>
            <div className="grid grid-cols-2 gap-2">
              <label>
                Aparat
                <select
                  className={field}
                  value={draft.type}
                  onChange={(e) =>
                    edit({
                      ...draft,
                      type: e.target.value,
                      width: presets[e.target.value as keyof typeof presets],
                    })
                  }
                >
                  {Object.keys(presets).map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                Moduły
                <select
                  className={field}
                  value={draft.width}
                  onChange={(e) => edit({ ...draft, width: +e.target.value })}
                >
                  {range(c.cols).map((i) => (
                    <option key={i}>{i + 1}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="block">
              Opis
              <input
                className={field}
                maxLength={70}
                value={draft.name}
                onChange={(e) => edit({ ...draft, name: e.target.value })}
                placeholder="np. Oświetlenie salonu"
              />
            </label>
            <label className="block">
              Obwód
              <input
                className={field}
                list="din-circuits"
                value={draft.circuit}
                maxLength={40}
                onChange={(e) =>
                  edit({ ...draft, circuit: e.target.value.toUpperCase() })
                }
                placeholder="Wybierz lub wpisz oznaczenie"
              />
            </label>
            <datalist id="din-circuits">
              {circuits.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </datalist>
            {!fits(c, draft) && (
              <p role="alert">
                Brak miejsca lub kolizja. Zmień pozycję lub szerokość.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button disabled={!fits(c, draft)} onClick={save}>
                {existing ? "Zmień" : "Wstaw"}
              </Button>
              <Button variant="outline" onClick={() => edit(undefined)}>
                Anuluj
              </Button>
              {existing && (
                <Button
                  variant="destructive"
                  onClick={() => {
                    set({
                      ...c,
                      devices: c.devices.filter((d) => d.id !== existing.id),
                    });
                    edit(undefined);
                  }}
                >
                  Usuń
                </Button>
              )}
            </div>
          </div>
        )}
        <p className="text-xs text-muted-foreground">
          Sprawdź szerokość w karcie aparatu. Układ pokazuje zajętość szyn. Nie
          sprawdza poprawności zabezpieczeń. Po zastosowaniu kliknij „Zapisz”.
        </p>
        {c.devices
          .slice()
          .sort((a, b) => a.row - b.row || a.start - b.start)
          .map((d) => (
            <button
              key={d.id}
              disabled={!!draft}
              className="block w-full text-left border-b pb-2 break-words"
              onClick={() => edit(d)}
            >
              DIN {d.row + 1}.{d.start + 1} · {d.type} · {d.width} M ·{" "}
              {d.circuit} {d.name}
            </button>
          ))}
        <h3 className="font-semibold">Obwody na rzutach</h3>
        {circuits.length === 0 && (
          <p>Przypisz obwód do punktu lub trasy na planie.</p>
        )}
        {circuits.map((x) => (
          <div key={x} className="space-y-1">
            <b>{x} {floors[0]?.drawing?.labels[x]}</b> ·{" "}
            {c.devices
              .filter((d) => d.circuit === x)
              .map((d) => d.type)
              .join(", ") || "bez aparatu"}
            {floors.map((f) => {
              const ms = f.marks.filter((m) => m.circuit === x);
              return ms.length ? (
                <button
                  key={f.id}
                  disabled={!!draft}
                  className="block w-full rounded-lg border p-2 text-left"
                  onClick={() => {
                    if (c !== initial && dirty) apply(c);
                    jump(f.id, x);
                  }}
                >
                  {f.name} · punkty{" "}
                  {ms.filter((m) => m.path.length === 1).length} · trasy{" "}
                  {ms.filter((m) => m.path.length > 1).length} →
                </button>
              ) : null;
            })}
          </div>
        ))}
      </div>
    </AdminDrawer>
  );
}

