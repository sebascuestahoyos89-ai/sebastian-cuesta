export type SiteLanguage = "en" | "es";

export function languageFromPath(path: string): SiteLanguage {
  return /^\/es(?:\/|[?#]|$)/.test(path) ? "es" : "en";
}

export function withoutLanguage(path: string): string {
  return path.replace(/^\/(?:en|es)(?=\/|[?#]|$)/, "") || "/";
}

/** Localise website pages only; assets, API URLs, anchors and external URLs stay intact. */
export function localizedHref(href: string, lang: SiteLanguage): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const plain = withoutLanguage(href);
  const pathname = plain.split(/[?#]/, 1)[0];
  if (/\.[^/]+$/.test(pathname) || /^\/api(?:\/|$)/.test(pathname)) return href;
  if (lang === "en") return plain.startsWith("?") || plain.startsWith("#") ? "/" + plain : plain;
  return "/es" + (plain === "/" ? "" : plain);
}
