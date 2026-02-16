/** Detects current device */
export const getDeviceType = (userAgent?: string) => {
  if (!userAgent) return "desktop"; // fallback dla server-side
  return /Mobi|Android/i.test(userAgent) ? "mobile" : "desktop";
};
