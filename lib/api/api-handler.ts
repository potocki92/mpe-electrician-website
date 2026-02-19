import { NextRequest, NextResponse } from "next/server";

import { AppError } from "@/lib/error/error";
import { reportError } from "@/lib/error/error.report";

import { getStatusFromCode } from "../error/getStatusFromCode";

export function withApiHandler<T>(
  handler: (req: NextRequest) => Promise<T | NextResponse>
) {
  return async (req: NextRequest) => {
    try {
      const result = await handler(req);

      if (result instanceof NextResponse) {
        return result;
      }

      return NextResponse.json(
        { success: true, data: result },
        { status: 200 },
      );
    } catch (error) {
      reportError(error, "[API] Route failed");

      if (error instanceof AppError) {
        const status = getStatusFromCode(error.code);
        return NextResponse.json(
          { success: false, error: error.userMessage, meta: error.meta },
          { status },
        );
      }

      return NextResponse.json(
        { success: false, error: "Wystąpił nieoczekiwany błąd" },
        { status: 500 },
      );
    }
  };
}
