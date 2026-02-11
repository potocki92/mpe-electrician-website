/** Detects current device */
export const getDeviceType = (): "mobile" | "desktop" => {
  return /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "desktop";
};
