# Scientific collaboration measurement

## Current status

No GA4, Google Tag Manager, Vercel Web Analytics SDK or other analytics collector is configured in the repository. The interface below is implemented and tested, but **events are not being collected**. No second analytics platform, tracking script, public dashboard, cookies, persistent visitor identifier or event queue has been added.

`src/lib/analytics.ts` exposes `configureContactAnalytics({ hasConsent, send })`. Integrate one approved provider in a client bootstrap only after the owner chooses it and the site's consent policy is defined. `hasConsent` must report current consent on each event, including withdrawal. Honour Do Not Track and Global Privacy Control. Disconnect with the returned disposer. Do not infer consent from a CTA click or contact submission. No past events are replayed if the visitor later grants consent.

The provider adapter must also disable automatic page-location/full-query, referrer, user-property and form-field capture: the application's allowlist cannot control a provider's automatic collection. Verify the provider's outbound network payloads before enabling it. No integration should change contact delivery or validation.

## Event contract

| Event | Trigger | Allowed fields |
| --- | --- | --- |
| `contact_cta_click` | An uncancelled semantic link click | `language` (`en`/`es`), `source` (`header_desktop`, `mobile_navigation`, `home_hero`, `home_collaboration`) |
| `contact_form_view` | The active form reaches 25% visibility; once per page view | `language` |
| `contact_form_submit_success` | API HTTP success **and** `accepted === true`; once per page view | `language` |

The form visibility observer disconnects after its first qualifying observation. Disabled forms have no form element/observer. Failed validation, missing or failed Turnstile verification, network errors and provider failures do not reach the success event call. The synchronous submission guard remains unchanged. Provider exceptions are swallowed so measurement cannot turn an accepted enquiry into an error.

Only the event name and fields above are constructed and passed to the adapter, even if an untyped caller supplies extras. Never pass names, email addresses, recipients, organisations, messages, tokens, credentials, URLs, query strings or free-form text. No event payloads are logged in the application.

## Measurement definitions

- CTA clicks: count `contact_cta_click`, grouped by its four source identifiers.
- Form views: count `contact_form_view`; excludes environments with a disabled form.
- Accepted forms: count `contact_form_submit_success`; this measures provider acceptance, **not inbox delivery**.
- Form conversion rate: accepted forms / form views for the same reporting period and consented population; return no rate when the denominator is zero. Aggregates do not provide reliable individual cross-page attribution.
- CTA-to-form progression: compare CTA totals with form views as aggregate signals, not identified visitor funnels.
- Language usage: compare the `language` counts where consent permits, without visitor identification.

Consent, browser privacy signals, blockers, early navigation and an unconfigured provider cause undercounting. These metrics cannot represent all visitors. Separate Resend recipient delivery events and actual inbox confirmation from website conversion events.

## Validation

Targeted automated tests cover default-off behaviour, consent withdrawal, no replay, all four source identifiers, allowlisted payload construction, invalid events, one view/success per page, privacy signals and provider exceptions. Existing API tests cover validation, Turnstile failures, provider errors and explicit acceptance. Hosted UI checks should confirm CTA destinations and visibility/disabled states; a real Preview submission still requires correctly scoped secrets and manual Turnstile completion. Provider dashboard/network verification remains pending until a provider is approved and connected.
