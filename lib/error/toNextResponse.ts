import { NextResponse } from "next/server";

import { AppError } from "./error";
import { reportError } from "./error.report";
import { getStatusFromCode } from "./getStatusFromCode";

type ErrorContext = Record<string, unknown> & {
  sessionId?: string;
  clientIp?: string;
};

const FALLBACK_MESSAGE = "Coś poszło nie tak";

export const toNextResponse = (err: unknown, context?: ErrorContext) => {
  reportError(err, "[Routing]", context);

  let message = FALLBACK_MESSAGE;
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
