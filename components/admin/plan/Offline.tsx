"use client";
import { useEffect, useState } from "react";
import { AdminDrawer } from "../AdminDrawer";
import { Button } from "@/components/ui/button";
import type { Floor } from "@/lib/plan";
import { compare, merge, offlineKey, prepare, type Pack } from "@/lib/offline";
async function install() {
  if (!navigator.serviceWorker || !navigator.locks || !window.caches)
    throw Error("Przeglądarka nie obsługuje listy offline.");
  const r = await navigator.serviceWorker.register("/roboty/sw.js", {
    scope: "/roboty/",
  });
  const worker = r.installing || r.waiting || r.active;
  if (!worker) throw Error("Nie znaleziono modułu offline.");
  if (worker.state !== "activated")
    await new Promise<void>((ok, fail) => {
      const timer = setTimeout(
        () => fail(Error("Przekroczono czas instalacji.")),
        20000,
      );
      worker.addEventListener("statechange", () => {
        if (worker.state === "activated") {
          clearTimeout(timer);
          ok();
        }
        if (worker.state === "redundant") {
          clearTimeout(timer);
          fail(Error("Ponów pobieranie listy."));
        }
      });
    });
  for (const path of ["/roboty/lista.html", "/roboty/lista.js"])
    if (!(await caches.match(path)))
      throw Error(
        "Brak plików offline. Otwórz listę z dostępem do sieci i ponów próbę.",
      );
}
export function Offline({
  project,
  floors,
  revision,
  changed,
  close,
  sync,
}: {
  project: string;
  floors: Floor[];
  revision: number;
  changed: boolean;
  close: () => void;
  sync: (next: Floor[]) => Promise<number>;
}) {
  const key = offlineKey(project);
  const [pack, set] = useState<Pack | null>(null);
  const [label, name] = useState("Budowa " + project.slice(0, 6));
  const [busy, lock] = useState(false);
  const [msg, say] = useState("");
  const [choices, choose] = useState<Record<string, "local" | "server">>({});
  const changes = pack ? compare(pack, floors) : [];
  function read(): Pack | null {
    return JSON.parse(localStorage.getItem(key) || "null");
  }
  function refresh() {
    try {
      const p = read();
      set(p);
      if (p) name(p.label);
      choose({});
    } catch {
      say("Brak dostępu do pamięci przeglądarki.");
    }
  }
  useEffect(() => {
    refresh();
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);
  async function update() {
    lock(true);
    say("");
    try {
      if (!changes.length) await install();
      await navigator.locks.request(key, async () => {
        if (read()?.token !== pack?.token)
          throw Error(
            "Lista zmieniła się. Sprawdź najnowszą wersję i ponów próbę.",
          );
        const next =
          pack && changes.length ? merge(pack, floors, choices) : floors;
        const rev = changes.length ? await sync(next) : revision;
        const fresh = prepare(project, label.trim(), rev, next);
        localStorage.setItem(key, JSON.stringify(fresh));
        say(
          changes.length
            ? "Zsynchronizowano i odświeżono listę."
            : "Lista gotowa. Otwórz ją i dodaj do zakładek w tej przeglądarce.",
        );
      });
    } catch (e) {
      say(
        e instanceof Error
          ? e.message
          : "Błąd zapisu. Sprawdź połączenie i wolne miejsce.",
      );
    } finally {
      refresh();
      lock(false);
    }
  }
  return (
    <AdminDrawer
      title="Budowa offline"
      description="Lista robót na tym urządzeniu"
      open
      onClose={close}
      busy={busy}
    >
      <div className="space-y-4 text-sm">
        <p>
          Przed wyjazdem pobierz listę. Bez internetu możesz filtrować punkty i
          trasy oraz zmieniać statusy. Po powrocie do sieci otwórz
          synchronizację z listy.
        </p>
        <p className="text-muted-foreground">
          Na tym urządzeniu lista będzie dostępna bez logowania również po
          wylogowaniu. Zapisuj ją wyłącznie na prywatnym sprzęcie. Kopię możesz
          usunąć na dole listy.
        </p>
        <label className="block">
          Nazwa na urządzeniu
          <input
            value={label}
            maxLength={60}
            className="mt-1 w-full rounded-xl border p-3 bg-background text-base"
            onChange={(e) => name(e.target.value)}
          />
        </label>
        {pack && (
          <>
            <Button variant="outline" asChild className="w-full">
              <a href={"/roboty/lista.html#" + project}>Otwórz listę robót</a>
            </Button>
            <p>
              Wersja lokalna {pack.revision} · serwer {revision} · do
              synchronizacji {changes.length}
            </p>
          </>
        )}
        {changes.map(({ t, remote, state, conflict }) => (
          <div key={t.id} className="border-t py-2 break-words">
            <b>
              {t.floor} · {t.label}
            </b>
            <p>Telefon · {state}</p>
            {conflict && (
              <div className="space-y-2">
                <p className="text-orange-500">
                  Serwer · {remote || "Element usunięty"}
                </p>
                <label className="block">
                  <input
                    type="radio"
                    name={t.id}
                    checked={choices[t.id] === "server"}
                    onChange={() => choose({ ...choices, [t.id]: "server" })}
                  />{" "}
                  Zachowaj wersję serwera i odrzuć zmianę lokalną
                </label>
                {remote && (
                  <label className="block">
                    <input
                      type="radio"
                      name={t.id}
                      checked={choices[t.id] === "local"}
                      onChange={() => choose({ ...choices, [t.id]: "local" })}
                    />{" "}
                    Zastosuj status z telefonu
                  </label>
                )}
              </div>
            )}
          </div>
        ))}
        {changed ? (
          <p>Najpierw zapisz zmiany w edytorze.</p>
        ) : !changes.length && !floors.some((f) => f.marks.length) ? (
          <p>Dodaj punkty lub trasy do planu.</p>
        ) : (
          <Button
            disabled={
              busy ||
              !label.trim() ||
              changes.some((c) => c.conflict && !choices[c.t.id])
            }
            onClick={update}
            className="w-full"
          >
            {busy
              ? "Przetwarzanie…"
              : changes.length
                ? "Synchronizuj z projektem"
                : pack
                  ? "Odśwież kopię offline"
                  : "Pobierz listę offline"}
          </Button>
        )}
        <p role="status">{msg}</p>
      </div>
    </AdminDrawer>
  );
}
