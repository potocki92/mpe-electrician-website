import { NextRequest } from "next/server";

/**
 * Wyznacza adres IP klienta na podstawie nagłówków proxy.
 *
 * Kolejność priorytetów:
 * 1. `x-forwarded-for` (pierwszy adres z listy),
 * 2. `x-real-ip`,
 * 3. `x-vercel-forwarded-for` (pierwszy adres z listy),
 * 4. fallback lokalny `::1`.
 *
 * @param req Obiekt żądania Next.js.
 * @returns Ustalony adres IP klienta.
 */
export const getClientIp = (req: NextRequest): string => {
  const xForwardedFor = req.headers.get("x-forwarded-for");
  if (xForwardedFor) return xForwardedFor.split(",")[0].trim();

  const xRealIp = req.headers.get("x-real-ip");
  if (xRealIp) return xRealIp;

  const vercelIp = req.headers.get("x-vercel-forwarded-for");
  if (vercelIp) return vercelIp.split(",")[0].trim();

  // fallback lokalny
  return "::1";
};
