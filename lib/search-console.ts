export type Row = {
  keys?: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};
export function dates(days: number, now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Los_Angeles",
  }).format(now);
  const date = (n: number) =>
    new Date(Date.parse(today + "T00:00:00Z") - n * 86400000)
      .toISOString()
      .slice(0, 10);
  return { startDate: date(days), endDate: date(1) };
}
export function matches(site: string, origin: string) {
  const url = new URL(origin);
  if (site.startsWith("sc-domain:")) {
    const name = site.slice(10);
    return url.hostname === name || url.hostname.endsWith("." + name);
  }
  return site === url.origin + "/";
}
async function request<T>(
  token: string,
  url: string,
  body?: object,
): Promise<T> {
  const response = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Bearer " + token,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok)
    throw Error(
      response.status === 401
        ? "Sesja Google wygasła. Połącz ponownie."
        : response.status === 403
          ? "Sprawdź dostęp do usługi oraz włączenie Search Console API w Google Cloud."
          : "Błąd Google Search Console (" + response.status + ").",
    );
  return response.json();
}
export async function searchReport(
  token: string,
  origin: string,
  days: number,
) {
  const base = "https://www.googleapis.com/webmasters/v3/sites";
  const sites = await request<{
    siteEntry?: { siteUrl: string; permissionLevel: string }[];
  }>(token, base);
  const list = sites.siteEntry?.filter(
    (s) =>
      s.permissionLevel !== "siteUnverifiedUser" && matches(s.siteUrl, origin),
  );
  const site = (list?.find((s) => s.siteUrl === origin + "/") || list?.[0])
    ?.siteUrl;
  if (!site)
    throw Error(
      "Brak dostępu do tej witryny w Search Console. Zweryfikuj " +
        origin +
        "/ na wybranym koncie Google.",
    );
  const period = dates(days);
  const query = (dimensions: string[]) =>
    request<{ rows?: Row[] }>(
      token,
      base + "/" + encodeURIComponent(site) + "/searchAnalytics/query",
      { ...period, dimensions, type: "web", rowLimit: 10 },
    );
  const [summary, terms] = await Promise.all([query([]), query(["query"])]);
  return { site, period, summary: summary.rows?.[0], terms: terms.rows || [] };
}
export async function inspect(
  token: string,
  siteUrl: string,
  inspectionUrl: string,
) {
  const data = await request<{
    inspectionResult?: {
      indexStatusResult?: {
        verdict?: string;
        coverageState?: string;
        lastCrawlTime?: string;
      };
    };
  }>(
    token,
    "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
    { siteUrl, inspectionUrl, languageCode: "pl-PL" },
  );
  return data.inspectionResult?.indexStatusResult;
}
