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
    const res = await fetch(url, { ...options, signal: controller.signal });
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
