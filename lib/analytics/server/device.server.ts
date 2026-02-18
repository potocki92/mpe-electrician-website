/**
 * Detects device type from user agent
 */
export const getDeviceType = (
  userAgent?: string
): "mobile" | "desktop" => {
  if (!userAgent) return "desktop";
  return /Mobi|Android/i.test(userAgent) ? "mobile" : "desktop";
};