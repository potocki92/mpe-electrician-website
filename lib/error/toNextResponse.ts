import { NextResponse } from "next/server";

import { AppError } from "./error";
import { reportError } from "./error.report";
import { getStatusFromCode } from "./getStatusFromCode";

interface ErrorContext {
  sessionId?: string;
  clientIp?: string;
}
export const toNextResponse = (err: unknown, context?: ErrorContext) => {
  reportError(err, "[Routing]", context);

  let message = "Coś poszło nie tak";
  let status = 500;
  let code: string = "UNKNOWN";

  if (err instanceof AppError) {
    message = err.userMessage;
    code = err.code;
    status = getStatusFromCode(err.code);
  } else if (err instanceof Error) {
    message = err.message || message;
  } else {
    message = typeof err === "string" ? err : JSON.stringify(err);
  }

  return NextResponse.json(
    { success: false, error: message, code },
    { status },
  );
};
