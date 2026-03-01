import crypto from "crypto";

import { NextRequest } from "next/server";

import { getClientIp } from "@/lib/api/getClientIp";

/**
 * Generuje stabilny identyfikator sesji po stronie backendu.
 * Bazuje na IP + User-Agent.
 */
export function getServerSessionId(req: NextRequest): string {
  const ip = getClientIp(req) ?? "unknown";
  const userAgent = req.headers.get("user-agent") ?? "unknown";

  const raw = `${ip}:${userAgent}`;

  return crypto.createHash("sha256").update(raw).digest("hex");
}