# Website architecture Preview

Implemented on `feature/website-architecture-redesign`, based on the published
Phase 1 merge `c9d4ff43738632c404ebaee08bcd71b20753f72a`. PR #1 was inspected
and is already merged, rather than still draft. The initial working tree was
clean. This redesign must remain in Preview until the owner approves production.

## Architecture

- Home: unchanged hero heading, concise introduction, reordered credentials,
  four research-area cards, and exactly four selected publications.
- About: biography, education, professional background, awards and mentoring.
  Technical expertise moved to Research. No employment dates, new outreach
  activities or career achievements have been invented.
- Research: four integrated areas, evidence-linked contributions, scientific
  questions, retained relevant project methods/skills/relevance, high-level
  current membrane-protein work, and technical expertise.
- Publications: 35 unique DOI records, bilingual summaries, original titles,
  author/journal/year details, overlapping area filters, search and year sorting.
- Collaborate: academic and industry options with equal visual priority, plus
  the existing bilingual contact component and Manchester email fallback.
  Consultancy wording does not imply institutional endorsement.

Testimonials remain roadmap-only until real statements and permission are
available. No empty testimonial cards or invented endorsements are displayed.

## Bibliography and provenance

The requested 35-record source was found at
`C:\Seb_web\z_files_chatgtp\Sebastian_Cuesta_Publications_Website_Catalogue.docx`.
It repeats records under overlapping headings. Importing by DOI consolidates
these into exactly 35 records. The two broader editorial catalogues in the same
folder contain 57 provisional records and were not substituted for the requested
35-publication list. The original documents are not copied into the repository.

The source document supplies metadata and original reader-friendly summaries
based on publisher, PubMed and university abstracts. These are editorial
paraphrases, not reproduced publisher abstracts. Spanish summaries were prepared
for the website; original research titles and author names remain untranslated.
The featured summaries contain 50–80 words in both languages.

Primary records independently consulted for the four selected papers:

- [Nature Chemical Biology, 2024](https://www.nature.com/articles/s41589-024-01657-7)
- [ACS, ElectroPredictor, 2023](https://pubs.acs.org/doi/10.1021/acs.jcim.2c01367)
- [PubMed, cruzioseptins, 2021](https://pubmed.ncbi.nlm.nih.gov/33942149/)
- [University publication record, amide cleavage, 2021](https://research.usfq.edu.ec/es/publications/a-computational-study-of-the-reaction-mechanism-involved-in-the-f/)

Additional Crossref publisher-deposited metadata checks succeeded for catalogue
records 2, 4, 5, 6, 7, 9, 10, 11, 12, 14 and 15. Other requests were rate-limited;
they retain the supplied bibliography metadata, rather than fabricated authors
or claimed independent verification. Journal issue years from the supplied
catalogue are retained, including papers published online in the prior year.
The article marked as a review remains clearly labelled. Area assignments are
editorial and do not imply every computational paper uses AI. The amide-cleavage
summary was corrected to avoid describing the unconstrained amide as strained.
Final scientific copy review is recommended before production publication.

## URL preservation and SEO

The old `/research → /about` and `/publications → /projects` redirects are removed.
`/projects` permanently redirects to `/research`; all four known project URLs
redirect to the relevant research anchor (the membrane-protein page maps to
`#current-research`). Unknown legacy project slugs lead to the Research overview.
`/contact` permanently redirects to `/collaborate`. Next.js preserves incoming
query parameters. Canonical metadata, internal links and sitemap use the five
new destinations. Scientific Notes remains hidden and `noindex, nofollow`.
The publication catalogue includes CollectionPage/ItemList structured data.

## Security and service boundaries

The Resend/Turnstile API route is unchanged. The contact component is reused with
only the collaboration content and a form-section anchor added. Both CV binaries
are unchanged. No Cloudflare DNS, Vercel project settings, environment variables,
Resend configuration, Turnstile credentials, redirects at the hosting-account
level or security protections are changed.

The earlier enabled contact test variables are scoped to
`feature/website-phase1`. This new branch therefore defaults to the safe email
fallback. Enabling live form testing on this branch would require separately
authorized service configuration, which this brief prohibits. Mocked endpoint
tests still verify both recipients, Reply-To, expired tokens and provider errors.

## Validation

- Next.js optimized production-mode build passed locally.
- TypeScript and 17 automated tests passed (11 existing contact tests and six
  catalogue/redirect tests).
- Browser and live Preview validation results will be recorded in the draft PR.
- Production publication and contact-form activation remain unapproved.
