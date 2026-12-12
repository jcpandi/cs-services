/**
 * Conversion events, pushed to window.dataLayer so Google Tag Manager / GA4 can pick them up
 * once a container is installed. Until then they just sit in the array. Never put names, phone
 * numbers or message text in here.
 */
export type TrackEvent = "call_click" | "estimate_click" | "estimate_form_start" | "estimate_form_error" | "estimate_form_submit";

export function track(event: TrackEvent, params: Record<string, string> = {}) {
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ event, ...params });
}

/** Where on the page something was clicked: the nearest data-cta-area, section id or landmark. */
export function areaOf(el: Element) {
  const area = el.closest<HTMLElement>("[data-cta-area], section[id], header, footer");
  return area?.dataset.ctaArea || area?.id || area?.tagName.toLowerCase() || "page";
}
