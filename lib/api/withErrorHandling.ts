import { NextRequest, NextResponse } from "next/server";

import { toNextResponse } from "../error/toNextResponse";

import { getClientIp } from "./getClientIp";

type RouteHandler = (req: NextRequest) => Promise<NextResponse> | NextResponse;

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
