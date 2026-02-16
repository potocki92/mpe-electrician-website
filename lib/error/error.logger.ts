export const logError = (
  err: unknown,
  context?: string,
  meta?: Record<string, any>
) => {
  if (err instanceof Error) {
    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        context,
        name: err.name,
        message: err.message,
        stack: err.stack,
        meta: meta || {},
      })
    );
  } else {
    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        context,
        error: err,
        meta: meta || {},
      })
    );
  }
};