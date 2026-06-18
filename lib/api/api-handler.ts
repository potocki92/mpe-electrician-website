import { NextRequest, NextResponse } from "next/server";

import { toNextResponse } from "@/lib/error/toNextResponse";

/**
 * Owijka dla handlerów route API, która standaryzuje odpowiedzi i błędy.
 *
 * Zachowanie:
 * - dla zwykłej wartości zwraca `{ success: true, data }`,
 * - dla już zbudowanego `NextResponse` zwraca go bez modyfikacji,
 * - dla błędu deleguje formatowanie do `toNextResponse`, dzięki czemu
 *   kontrakt odpowiedzi błędu (`{ success: false, error, code }`) jest
 *   spójny z resztą aplikacji i nie ujawnia danych diagnostycznych (`meta`).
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
      return toNextResponse(error, { context: "[API] Route failed" });
    }
  };
}
