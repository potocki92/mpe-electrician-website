/** Returns a unique session ID for analytics */
export const getSessionId = (): string => {
  // np. localStorage lub cookies
  let sessionId = localStorage.getItem("sessionId");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem("sessionId", sessionId);
  }
  return sessionId;
};
