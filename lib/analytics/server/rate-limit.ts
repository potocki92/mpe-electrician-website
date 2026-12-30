import { createHmac } from "node:crypto";
import { isIP } from "node:net";

import { createAdminClient } from "@/lib/supabase/admin";

/** IPv6 privacy addresses rotate inside a /64; use the network, not the host. */
export function analyticsNetwork(raw: string): string | null {
  const value = raw.trim();
  if (isIP(value) === 4) return value;
  if (isIP(value) !== 6 || value.includes("%")) return null;
  // URL canonicalizes IPv4-mapped addresses and compressed IPv6.
  const canonical = new URL(`http://[${value}]/`).hostname.slice(1, -1);
  const [left, right] = canonical.split("::");
  const prefix = left ? left.split(":") : [];
  const suffix = right ? right.split(":") : [];
  const groups = right === undefined ? prefix : [...prefix, ...Array(8 - prefix.length - suffix.length).fill("0"), ...suffix];
  const hex = groups.map(group => Number.parseInt(group, 16));
  if (hex.slice(0, 5).every(n => n === 0) && hex[5] === 0xffff) {
    return [hex[6] >> 8, hex[6] & 255, hex[7] >> 8, hex[7] & 255].join(".");
  }
  return hex.slice(0, 4).map(n => n.toString(16)).join(":") + "::/64";
}

/** Only Vercel's platform-provided headers may determine identity. Else use one shared safe bucket. */
export function analyticsClientKey(headers: Headers, secret: string, onVercel: boolean): string {
  const forwarded = onVercel ? (headers.get("x-vercel-forwarded-for") ?? headers.get("x-forwarded-for")) : null;
  const network = forwarded ? analyticsNetwork(forwarded.split(",")[0]) : null;
  if (!secret) throw new Error("Missing analytics rate-limit secret");
  return createHmac("sha256", secret).update("mpe:analytics:network:v1:" + (network ?? "unavailable")).digest("hex");
}

export async function reserveAnalyticsBudget(headers: Headers, eventCount: number): Promise<number> {
  const key = analyticsClientKey(headers, process.env.SUPABASE_SERVICE_ROLE_KEY ?? "", process.env.VERCEL === "1");
  const { data, error } = await createAdminClient().rpc("reserve_analytics_budget", {
    p_client_key: key,
    p_event_count: eventCount,
  });
  if (error || typeof data !== "number" || !Number.isInteger(data) || data < 0 || data > 86400) {
    throw new Error("Analytics rate limiter unavailable");
  }
  return data;
}
