// lib/http/api-handler.ts
import { NextRequest, NextResponse } from "next/server";
import { AppError } from "@/lib/error/error";
import { reportError } from "@/lib/error/error.report";

export function withApiHandler<T>(handler: (req: NextRequest) => Promise<T>) {
  return async (req: NextRequest) => {
    try {
      const result = await handler(req);
      return NextResponse.json({ success: true, data: result }, { status: 200 });
    } catch (error) {
      reportError(error, "[API] Route failed");

      if (error instanceof AppError) {
        return NextResponse.json(
          { success: false, error: error.userMessage, meta: error.meta },
          { status: error.httpStatus }
        );
      }

      return NextResponse.json(
        { success: false, error: "Wystąpił nieoczekiwany błąd" },
        { status: 500 }
      );
    }
  };
}