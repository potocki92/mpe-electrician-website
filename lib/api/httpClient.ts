/**
 * Generic API response type.
 * @template T - Type of expected data from the API.
 */
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

/**
 * Universal HTTP client for API requests.
 * Handles JSON parsing, errors, timeouts, and proper TypeScript typing.
 *
 * @template T - Type of expected API response data
 * @param {string} url - API endpoint URL
 * @param {RequestInit} [options] - fetch options (method, headers, body, etc.)
 * @param {number} [timeout=5000] - request timeout in milliseconds
 * @returns {Promise<ApiResponse<T>>} - API response with strong typing
 *
 * @example
 * const result = await httpClient<{ leadId: string }>("/api/contact", { method: "POST", body: JSON.stringify(data) });
 * if (result.success) console.log(result.data.leadId);
 */
export const httpClient = async <T>(
  url: string,
  options: RequestInit = {},
  timeout = 5000
): Promise<ApiResponse<T>> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);

    const contentType = response.headers.get("Content-Type") || "";
    let json: T | undefined;

    if (contentType.includes("application/json")) {
      json = await response.json();
    }

    if (!response.ok) {
      return {
        success: false,
        error: (json as any)?.error || response.statusText || "Unknown error",
      };
    }

    return { success: true, data: json! };
  } catch (err: any) {
    clearTimeout(id);
    if (err.name === "AbortError") return { success: false, error: "Request timed out" };
    return { success: false, error: err.message || "Unknown error" };
  }
};