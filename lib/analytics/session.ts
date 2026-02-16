/** Returns a unique session ID for analytics (safe for server & client) */
export const getSessionId = (): string => {
  if (typeof window !== "undefined" && window.localStorage) {
    // client-side
    let sessionId = localStorage.getItem("sessionId");
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem("sessionId", sessionId);
    }
    return sessionId;
  }

  // server-side fallback
  return "::1"; // np. fallback IP lub losowe UUID
};
