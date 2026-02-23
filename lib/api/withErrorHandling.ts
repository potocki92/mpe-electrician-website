import { NextRequest, NextResponse } from "next/server";

import { toNextResponse } from "../error/toNextResponse";

import { getClientIp } from "./getClientIp";

type RouteHandler = (req: NextRequest) => Promise<NextResponse> | NextResponse;

/**
 * Owijka błędów dla route handlerów Next.js.
 *
 * W przypadku wyjątku dołącza kontekst (`sessionId`, `clientIp`) i deleguje
 * formatowanie odpowiedzi do `toNextResponse`.
 *
 * @param handler Docelowy handler endpointu.
 * @returns Handler opakowany globalną obsługą błędów.
 */
export const withErrorHandling =
  (handler: RouteHandler) =>
  async (req: NextRequest): Promise<NextResponse> => {
    try {
      return await handler(req);
    } catch (err) {
      const sessionId = req.headers.get("x-session-id") ?? undefined;
      const clientIp = getClientIp(req);

      return toNextResponse(err, {
        sessionId,
        clientIp,
      });
    }
  };
