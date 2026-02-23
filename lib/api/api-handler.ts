import { NextRequest, NextResponse } from "next/server";

import { AppError } from "@/lib/error/error";
import { reportError } from "@/lib/error/error.report";

import { getStatusFromCode } from "../error/getStatusFromCode";

/**
 * Owijka dla handlerów route API, która standaryzuje odpowiedzi i błędy.
 *
 * Zachowanie:
 * - dla zwykłej wartości zwraca `{ success: true, data }`,
 * - dla już zbudowanego `NextResponse` zwraca go bez modyfikacji,
 * - dla `AppError` mapuje kod domenowy na HTTP status,
 * - dla nieznanych błędów zwraca ogólny błąd 500.
 *
 * @template T Typ danych zwracanych przez handler przy sukcesie.
 * @param handler Właściwy handler endpointu.
 * @returns Funkcja kompatybilna z Next.js Route Handler.
 */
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
