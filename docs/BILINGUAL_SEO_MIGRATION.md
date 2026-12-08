# Bilingual scientific website migration

## Routing and rendering

English public URLs remain `/`, `/about`, `/research`, `/publications`, `/collaborate`, and `/outreach`. Spanish equivalents are `/es`, `/es/about`, `/es/research`, `/es/publications`, `/es/collaborate`, and `/es/outreach`. Both render their own translated HTML before JavaScript runs, including the document language, title, description, canonical, Open Graph and Twitter metadata.

One `[lang]` route tree and the existing content bundles serve both languages. Explicit Next.js rewrites map the seven unprefixed page routes to the internal `en` rendering segment; direct `/en/...` requests permanently redirect to their existing unprefixed English URLs before those rewrites. No middleware, browser-language or stored-preference redirect chooses a language for visitors. The explicit language switch preserves search parameters (including repeated research areas and publication deep links) and hashes. Internal links retain the current locale; PDF, external and API URLs stay unchanged. Publication records, original titles, source URLs and category identifiers are unchanged.

Every public page has a self-canonical and reciprocal English/Spanish `hreflang` links with English as `x-default`. Filtered publication URLs canonicalise to their language's bibliography, rather than multiplying filter-index pages. The sitemap includes 12 English/Spanish page URLs and language alternates, excluding legacy routes and hidden Notes. Notes stays `noindex`. Preview metadata is `noindex`; Production remains indexable. Existing specific permanent project redirects remain in place, with corresponding Spanish redirects. The form still posts to the existing `/api/contact` endpoint on the same origin.

The global Person schema keeps the public Manchester email and existing verified affiliations. The Publications collection identifies the current language and language-specific URL. No private recipient or new scientific claim is added.

## Checks and release plan

1. Build and regenerate route types after the file moves (old `.next/types` references are stale until regeneration).
2. Verify all six page pairs with raw HTTP, not just the hydrated browser: actual language, translated heading/metadata, canonical, alternates, sitemap, robots and `noindex` Notes.
3. Test filtered publication and individual publication URLs in both languages, including switch/reload/back/forward and hashes.
4. Check locale-aware navigation, mobile menu, sticky contact anchor, CV language selection and unchanged approved PDF hashes.
5. Run TypeScript, the full existing suite plus targeted routing/analytics tests, and the optimized build. Recheck contact security and the safe disabled fallback; do not weaken verification to test a form.
6. Use the dedicated feature Preview. Branch-scoped secrets from older branches do not automatically apply. An account owner must configure separate Preview copies securely and allow the exact new Preview hostname in Turnstile before a real integration send can be completed. Never paste secrets into chat or repository files.
7. Request explicit Production release approval. This migration does not change Production variables, credentials, DNS, or the live deployment. If a release later needs rollback, redeploy the previous approved commit with existing Production configuration.

## Search Console owner actions

No Search Console connector is currently connected. Public sitemap availability does not establish submission or indexing. Do not claim that historical search results or caches have been removed.

After an approved Production release, open [Google Search Console](https://search.google.com/search-console), select the existing `sebastiancuesta.com` property, and:

1. In **Sitemaps**, inspect the existing entry and submit `https://sebastiancuesta.com/sitemap.xml` only if it is missing or needs updating. Review processing errors and the last-read date.
2. In **URL inspection**, inspect the English homepage, `/research`, `/publications`, `/collaborate` and their `/es` equivalents. Compare the user-declared canonical with Google's selected canonical. Use **Test live URL** and request indexing for important changed live URLs where available. A successful live test or request is not proof of indexing.
3. In **Page indexing**, review excluded/not-indexed pages and canonical/redirect issues. Filter Performance pages for `/projects` and inspect any exact obsolete URLs still receiving impressions; they should return the appropriate research redirects, not an indiscriminate homepage redirect.
4. If an owned obsolete URL still exposes private details in search, fix/remove the public source first. Use the property's **Removals** tool for a temporary hide where appropriate, then request recrawling of corrected pages. Be careful: do not request removal of the current valid scientific pages. Historical cached information and Google's update timing cannot be certified by this repository audit. If the source is outside the owned property, use Google's applicable outdated-content or personal-information request process.
5. Recheck indexing and canonical reports after Google has recrawled; record the observed status instead of inferring it from the sitemap.

References: [Next.js internationalization](https://nextjs.org/docs/15/app/guides/internationalization), [metadata alternates](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#alternates), [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions), [URL Inspection](https://support.google.com/webmasters/answer/9012289), [Removals](https://support.google.com/webmasters/answer/9689846).
