import { ApiResponse } from "./types";

type JsonObject = Record<string, unknown>;
type HttpClientOptions = Omit<RequestInit, "body"> & { body?: unknown };

/**
 * Rekurencyjnie sprawdza, czy payload zawiera wartości binarne (`File` / `Blob`).
 *
 * @param value Wartość do analizy.
 * @returns `true`, jeżeli gdziekolwiek w strukturze istnieje plik/binary blob.
 */
const hasBinaryValue = (value: unknown): boolean => {
  if (value instanceof File || value instanceof Blob) return true;

  if (Array.isArray(value)) {
    return value.some((item) => hasBinaryValue(item));
  }

  if (value && typeof value === "object") {
    return Object.values(value as JsonObject).some((item) => hasBinaryValue(item));
  }

  return false;
};

/**
 * Buduje `FormData` z payloadu obiektowego.
 *
 * Pola binarne są dodawane bezpośrednio, a pozostałe dane trafiają
 * do pola `payload` jako JSON.
 *
 * @param payload Obiekt wejściowy z danymi żądania.
 * @returns Gotowe `FormData` do wysyłki multipart.
 */
const toFormData = (payload: JsonObject): FormData => {
  const formData = new FormData();
  const jsonPayload: JsonObject = {};

  for (const [key, value] of Object.entries(payload)) {
    if (value instanceof File || value instanceof Blob) {
      formData.append(key, value);
      continue;
    }

    if (Array.isArray(value) && value.every((item) => item instanceof File || item instanceof Blob)) {
      for (const file of value) {
        formData.append(key, file);
      }
      continue;
    }

    jsonPayload[key] = value;
  }

  formData.append("payload", JSON.stringify(jsonPayload));
  return formData;
};

/**
 * Uniwersalny klient HTTP zwracający odpowiedź w formacie `ApiResponse<T>`.
 *
 * Obsługuje automatycznie:
 * - serializację JSON,
 * - przełączenie na `FormData` przy wykryciu danych binarnych,
 * - timeout przez `AbortController`,
 * - normalizację błędów HTTP i wyjątków runtime.
 *
 * @template T Typ danych zwracanych przy sukcesie.
 * @param url Adres endpointu.
 * @param options Opcje `fetch` (bezpośrednio mapowane do `RequestInit`, z `body?: unknown`).
 * @param timeout Maksymalny czas oczekiwania na odpowiedź w milisekundach.
 * @returns `ApiResponse<T>` z danymi albo błędem.
 */
export const httpClient = async <T>(
  url: string,
  options: HttpClientOptions = {},
  timeout = 30000,
): Promise<ApiResponse<T>> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const headers = new Headers(options.headers);
    const rawBody = options.body;
    let body: BodyInit | null | undefined;

    if (rawBody instanceof FormData || typeof rawBody === "string") {
      body = rawBody;
    } else if (rawBody && typeof rawBody === "object") {
      const payload = rawBody as JsonObject;

      if (hasBinaryValue(payload)) {
        body = toFormData(payload);
        headers.delete("Content-Type");
      } else {
        body = JSON.stringify(payload);
        if (!headers.has("Content-Type")) {
          headers.set("Content-Type", "application/json");
        }
      }
    } else {
      body = undefined;
    }

    const res = await fetch(url, {
      ...options,
      headers,
      body,
      signal: controller.signal,
    });

    const contentType = res.headers.get("Content-Type") || "";
    const isJson = contentType.includes("application/json");
    const json = isJson ? (await res.json()) : null;

    if (!res.ok) {
      const errorMessage =
        isJson &&
        json &&
        typeof json === "object" &&
        "error" in json &&
        typeof (json as { error?: unknown }).error === "string"
          ? (json as { error: string }).error
          : res.status === 413 ? "Załącznik jest za duży. Wybierz plik do 4 MB." : res.status === 429 ? "Za dużo prób. Odczekaj chwilę i spróbuj ponownie." : "Nie udało się wykonać zapytania. Spróbuj ponownie.";

      return { success: false, error: errorMessage };
    }

    if (json === null) {
      return { success: true, data: null as T };
    }

    return { success: true, data: json as T };
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return { success: false, error: "Nie udało się potwierdzić wysyłki w czasie. Spróbuj ponownie." };
    }

    return {
      success: false,
      error: "Brak połączenia lub błąd sieci. Spróbuj ponownie.",
    };
  } finally {
    clearTimeout(id);
  }
};
