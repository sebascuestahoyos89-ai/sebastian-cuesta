import type { SiteLanguage } from "./routing";

export const contactSources = [
  "header_desktop",
  "mobile_navigation",
  "home_hero",
  "home_collaboration",
] as const;
export type ContactSource = (typeof contactSources)[number];
export type ContactEvent =
  | { name: "contact_cta_click"; language: SiteLanguage; source: ContactSource }
  | { name: "contact_form_view" | "contact_form_submit_success"; language: SiteLanguage };

type AnalyticsAdapter = {
  /** Must reflect the visitor's current consent, including subsequent withdrawal. */
  hasConsent: () => boolean;
  /** Configure the provider to omit automatic URLs, queries, user properties and form data. */
  send: (event: ContactEvent) => void;
};

let adapter: AnalyticsAdapter | undefined;

/** No provider, scripts, cookies, storage, requests or event queue are installed by default. */
export function configureContactAnalytics(next: AnalyticsAdapter): () => void {
  adapter = next;
  return () => {
    if (adapter === next) adapter = undefined;
  };
}

export function trackContactEvent(event: ContactEvent): boolean {
  if (!adapter || (event.language !== "en" && event.language !== "es")) return false;
  if (
    typeof navigator !== "undefined" &&
    (navigator.doNotTrack === "1" ||
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl)
  )
    return false;
  // Construct an allowlisted payload; never forward caller-supplied extra properties.
  let safe: ContactEvent;
  if (event.name === "contact_cta_click") {
    if (!contactSources.includes(event.source)) return false;
    safe = { name: event.name, language: event.language, source: event.source };
  } else if (event.name === "contact_form_view" || event.name === "contact_form_submit_success") {
    safe = { name: event.name, language: event.language };
  } else return false;
  try {
    if (!adapter.hasConsent()) return false;
    adapter.send(safe);
    return true;
  } catch {
    // Measurement must never interrupt navigation or a successful contact submission.
    return false;
  }
}

/** One instance per contact page view: scrolling and duplicate callbacks cannot double count. */
export function createContactMeasurement(language: SiteLanguage) {
  const recorded = new Set<string>();
  return {
    record(name: "contact_form_view" | "contact_form_submit_success") {
      if (recorded.has(name)) return false;
      recorded.add(name);
      return trackContactEvent({ name, language });
    },
  };
}
