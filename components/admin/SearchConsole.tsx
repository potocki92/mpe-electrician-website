"use client";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/metadata";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { searchReport, inspect } from "@/lib/search-console";

type GoogleWindow = Window & {
  google?: {
    accounts: {
      oauth2: {
        initTokenClient: (opts: {
          client_id: string;
          scope: string;
          include_granted_scopes: boolean;
          callback: (r: { access_token?: string }) => void;
          error_callback: () => void;
        }) => { requestAccessToken: () => void };
      };
    };
  };
};
const configured = process.env.NEXT_PUBLIC_GSC_CLIENT_ID || "";
const key = "mpe-google-client";
const format = (n: number) =>
  n.toLocaleString("pl-PL", { maximumFractionDigits: 2 });
export function SearchConsole({ days }: { days: number }) {
  const [id, set] = useState(configured);
  const [open, expand] = useState(false);
  const [ready, enable] = useState(false);
  const [token, authorize] = useState("");
  const [report, display] =
    useState<Awaited<ReturnType<typeof searchReport>>>();
  const [index, show] = useState("");
  const [error, fail] = useState("");
  const [busy, lock] = useState(false);
  const [revision, reload] = useState(0);
  const version = useRef(0);
  useEffect(() => {
    if (!configured)
      try {
        set(localStorage.getItem(key) || "");
      } catch {}
  }, []);
  useEffect(() => {
    if (!token) return;
    let live = true;
    lock(true);
    fail("");
    display(undefined);
    show("");
    void searchReport(token, siteConfig.url, days)
      .then((r) => {
        if (live) display(r);
      })
      .catch((e) => {
        if (live) fail(e.message);
      })
      .finally(() => {
        if (live) lock(false);
      });
    return () => {
      live = false;
    };
  }, [days, token, revision]);
  function connect() {
    const oauth = (window as GoogleWindow).google?.accounts.oauth2;
    if (
      !oauth ||
      !/^\d+-[a-z0-9-]+\.apps\.googleusercontent\.com$/i.test(id.trim())
    )
      return fail(
        "Wpisz publiczny identyfikator klienta OAuth aplikacji internetowej.",
      );
    try {
      localStorage.setItem(key, id.trim());
    } catch {}
    const current = ++version.current;
    const cancel = () => {
      if (current === version.current) {
        lock(false);
        fail(
          "Nie połączono z Google. Sprawdź zgodę i blokadę wyskakujących okien.",
        );
      }
    };
    lock(true);
    fail("");
    try {
      oauth
        .initTokenClient({
          client_id: id.trim(),
          scope: "https://www.googleapis.com/auth/webmasters.readonly",
          include_granted_scopes: false,
          error_callback: cancel,
          callback: (r) => {
            if (current !== version.current) return;
            if (!r.access_token) return cancel();
            authorize(r.access_token);
            reload((v) => v + 1);
          },
        })
        .requestAccessToken();
    } catch {
      cancel();
    }
  }
  async function check() {
    if (!report) return;
    const current = version.current;
    show("Sprawdzam…");
    try {
      const r = await inspect(token, report.site, siteConfig.url + "/");
      if (current === version.current)
        show(
          (r?.coverageState ||
            (r?.verdict === "PASS"
              ? "W indeksie"
              : "Brak potwierdzenia indeksacji")) +
            (r?.lastCrawlTime
              ? " · Ostatnie pobranie " +
                new Date(r.lastCrawlTime).toLocaleDateString("pl-PL")
              : ""),
        );
    } catch {
      if (current === version.current)
        show(
          "Nie udało się sprawdzić indeksacji. Sprawdź dostęp lub ponów połączenie.",
        );
    }
  }
  const m = report?.summary;
  return (
    <details
      onToggle={(e) => {
        if (e.currentTarget.open) expand(true);
      }}
      className="mb-5 space-y-4 rounded-2xl border bg-card p-4"
    >
      <summary className="cursor-pointer text-lg font-semibold">
        Google Search Console
      </summary>
      {open && (
        <Script
          src="https://accounts.google.com/gsi/client"
          onReady={() => enable(true)}
          onError={() => fail("Nie udało się załadować logowania Google.")}
        />
      )}
      {!token && (
        <>
          <p className="text-sm text-muted-foreground">
            Dostęp tylko do odczytu. Połącz konto z potwierdzoną własnością tej
            strony lub uprawnieniami do jej danych. Token pozostaje w pamięci
            otwartej strony.
          </p>
          {!configured && (
            <details className="space-y-2 text-sm">
              <summary className="cursor-pointer">Konfiguracja Google</summary>
              <p>
                W{" "}
                <a
                  className="underline"
                  target="_blank"
                  rel="noreferrer"
                  href="https://console.cloud.google.com/apis/library/searchconsole.googleapis.com"
                >
                  Google Cloud
                </a>{" "}
                włącz Search Console API. W{" "}
                <a
                  className="underline"
                  target="_blank"
                  rel="noreferrer"
                  href="https://console.cloud.google.com/auth/clients"
                >
                  Klientach OAuth
                </a>{" "}
                dodaj aplikację internetową i ustaw autoryzowane źródło
                JavaScript na{" "}
                <strong className="break-all">{open && location.origin}</strong>
                . W trybie testowym dodaj swoje konto jako użytkownika
                testowego.
              </p>
              <label>
                Publiczny identyfikator klienta OAuth
                <input
                  className="mt-1 w-full rounded-lg border bg-background p-3 text-base"
                  placeholder="…apps.googleusercontent.com"
                  value={id}
                  onChange={(e) => set(e.target.value)}
                />
              </label>
              <p>
                Zapis lokalny w tej przeglądarce. Nie podawaj sekretu klienta.
              </p>
            </details>
          )}
        </>
      )}
      <div className="flex flex-wrap gap-2">
        <Button disabled={!ready || busy} onClick={connect}>
          {token ? "Połącz ponownie" : "Połącz z Google"}
        </Button>
        {token && (
          <Button
            variant="outline"
            disabled={busy}
            onClick={() => reload((v) => v + 1)}
          >
            Odśwież
          </Button>
        )}
        {(token || busy) && (
          <Button
            variant="ghost"
            onClick={() => {
              version.current++;
              authorize("");
              lock(false);
              display(undefined);
              fail("");
              show("");
            }}
          >
            Zamknij sesję
          </Button>
        )}
      </div>
      {busy && <p role="status">Oczekiwanie na Google…</p>}
      {error && (
        <p role="alert" className="text-orange-300">
          {error}
        </p>
      )}
      {report && (
        <>
          <p className="break-words text-sm text-muted-foreground">
            {report.site} · {report.period.startDate} – {report.period.endDate}
          </p>
          {m ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["Kliknięcia", format(m.clicks)],
                ["Wyświetlenia", format(m.impressions)],
                ["CTR", format(m.ctr * 100) + "%"],
                ["Średnia pozycja", format(m.position)],
              ].map(([label, v]) => (
                <div key={label} className="rounded-xl bg-muted p-3">
                  <p className="text-xs">{label}</p>
                  <strong className="text-xl">{v}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p>Brak danych w wybranym okresie.</p>
          )}
          {report.terms.length > 0 && (
            <div className="overflow-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th>Fraza</th>
                    <th>Kliknięcia</th>
                    <th>Pozycja</th>
                  </tr>
                </thead>
                <tbody>
                  {report.terms.map((t) => (
                    <tr key={t.keys?.[0]} className="border-t">
                      <td className="break-words py-2 pr-3">{t.keys?.[0]}</td>
                      <td>{t.clicks}</td>
                      <td>{format(t.position)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Button
            variant="outline"
            disabled={index === "Sprawdzam…"}
            onClick={check}
          >
            Sprawdź indeksację strony głównej
          </Button>
          <p role="status">{index}</p>
        </>
      )}
    </details>
  );
}
