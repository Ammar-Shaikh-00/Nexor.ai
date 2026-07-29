declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Fire a GA4 event when gtag is available (no-op in SSR / missing GA). */
export function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean | undefined>,
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

export function trackContactSubmit() {
  trackEvent("generate_lead", { method: "contact_form", form_id: "contact" });
  trackEvent("contact_form_submit", { form_id: "contact" });
}

export function trackAuditSubmit() {
  trackEvent("generate_lead", { method: "audit_form", form_id: "audit" });
  trackEvent("audit_form_submit", { form_id: "audit" });
}

export function trackCtaClick(ctaId: string) {
  trackEvent("cta_click", { cta_id: ctaId });
}
