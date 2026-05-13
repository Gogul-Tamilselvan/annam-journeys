// Replace with your real Google Analytics Measurement ID (e.g. "G-XXXXXXXXXX")
export const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";

export const isGAEnabled = () =>
  typeof GA_MEASUREMENT_ID === "string" &&
  GA_MEASUREMENT_ID.startsWith("G-") &&
  GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function trackPageview(path: string) {
  if (typeof window === "undefined" || !isGAEnabled() || !window.gtag) return;
  window.gtag("config", GA_MEASUREMENT_ID, { page_path: path });
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !isGAEnabled() || !window.gtag) return;
  window.gtag("event", name, params);
}
