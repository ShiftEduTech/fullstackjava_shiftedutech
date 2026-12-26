/**
 * Privacy-safe, opt-in GA4 event utility.
 * Completely dormant unless VITE_GA_MEASUREMENT_ID is explicitly set at build time.
 * Never pass PII (names, phone numbers, emails, form inputs) into event parameters.
 */

type AnalyticsParamValue = string | number | boolean;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? '';
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

let initialized = false;

export function isAnalyticsEnabled(): boolean {
  return GA_ID_PATTERN.test(GA_MEASUREMENT_ID);
}

/**
 * Inject GA4 gtag.js only when a valid Measurement ID is configured via env.
 * Safe under React StrictMode and repeated invocations.
 */
export function initAnalytics(): void {
  if (initialized || !isAnalyticsEnabled() || typeof document === 'undefined') {
    return;
  }
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    send_page_view: true,
  });

  const scriptId = 'ga4-gtag-script';
  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }
}

/**
 * Emit a non-PII interaction or conversion event if analytics is configured.
 */
export function trackEvent(
  eventName: string,
  params: Record<string, AnalyticsParamValue> = {}
): void {
  if (!isAnalyticsEnabled() || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params);
}
