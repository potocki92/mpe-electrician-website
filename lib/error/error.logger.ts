export const logError = (
  err: unknown,
  context?: string,
  meta?: Record<string, any>
) => {
  let logMessage = "";
  let logMeta = meta || {};

  if (err instanceof Error) {
    const appErr = err as any;
    logMessage =
      appErr.icon && appErr.code
        ? `${appErr.icon} [${appErr.code}] ${appErr.userMessage || appErr.message}`
        : appErr.message;
    logMeta = { ...(appErr.meta || {}), ...meta };
  } else {
    logMessage = typeof err === "string" ? err : JSON.stringify(err);
  }

  console.error(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      context,
      message: logMessage,
      meta: logMeta,
      stack: err instanceof Error ? err.stack : undefined,
    })
  );
};