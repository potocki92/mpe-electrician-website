// lib/api/httpClient.ts
import { ApiResponse } from "./types";

export const httpClient = async <T>(
  url: string,
  options: RequestInit = {},
  timeout = 5000,
): Promise<ApiResponse<T>> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const headers = options.headers || {};
    let body = options.body;

    if (body && !(body instanceof FormData)) {
      const hasFile = (obj: any): boolean => {
        return Object.values(obj).some((v) => {
          if (v instanceof File || v instanceof Blob) return true;
          if (typeof v === "object" && v !== null) return hasFile(v);
          return false;
        });
      };

      if (hasFile(body)) {
        const formData = new FormData();
        const jsonPayload: any = {};

        Object.entries(body as any).forEach(([key, value]) => {
          // Jeśli to jest plik, dodaj go bezpośrednio do FormData
          if (value instanceof File || value instanceof Blob) {
            formData.append(key, value);
          } 
          // Jeśli to tablica plików
          else if (Array.isArray(value) && value[0] instanceof File) {
             value.forEach(file => formData.append(key, file));
          }
          // Cała reszta (tekst, booleany) do JSONa
          else {
            jsonPayload[key] = value;
          }
        });

        formData.append("payload", JSON.stringify(jsonPayload));
        body = formData;
        
        if (headers instanceof Headers) headers.delete("Content-Type");
        else delete (headers as any)["Content-Type"];
      } else if (typeof body !== "string") {
        body = JSON.stringify(body);

        if (headers instanceof Headers) {
          if (!headers.has("Content-Type")) {
            headers.set("Content-Type", "application/json");
          }
        } else if (!(headers as Record<string, string>)["Content-Type"]) {
          (headers as Record<string, string>)["Content-Type"] = "application/json";
        }
      }
    }

    const res = await fetch(url, {
      ...options,
      headers,
      body,
      signal: controller.signal,
    });
    clearTimeout(id);

    const contentType = res.headers.get("Content-Type") || "";
    let json: T | undefined;

    if (contentType.includes("application/json")) {
      json = await res.json();
    }

    if (!res.ok) {
      return {
        success: false,
        error: (json as any)?.error || res.statusText || "Unknown error",
      };
    }

    return { success: true, data: json as T };
  } catch (err: any) {
    clearTimeout(id);
    if (err.name === "AbortError")
      return { success: false, error: "Request timed out" };
    return { success: false, error: err.message || "Unknown error" };
  }
};
