"use client";
import { ExternalLink } from "lucide-react";
import Link from "@/components/site/LocalizedLink";
import { isSebastianAuthor, publicationHref, type PublicationRecord } from "@/content/publications";
import { researchAreas } from "@/content/research";
import { catalogueUi } from "@/content/catalogue-ui";
import { useLang } from "@/lib/i18n";
import { ScientificText } from "./ScientificText";
import { localizedHref } from "@/lib/routing";
export function ResearchPublicationCard({
  pub,
  mode = "card",
  selected = false,
}: {
  pub: PublicationRecord;
  mode?: "compact" | "expanded" | "card" | "featured";
  selected?: boolean;
}) {
  const compact = mode === "compact";
  const { lang } = useLang();
  const t = catalogueUi[lang];
  const typeLabel =
    pub.publicationType === "preprint"
      ? t.preprintNote
      : pub.publicationType === "review"
        ? t.reviewBadge
        : pub.publicationType === "outreach"
          ? t.outreachBadge
          : t.originalBadge;
  const sourceLabel =
    pub.publicationType === "outreach"
      ? t.outreachRead
      : pub.sourceType === "pubmed" || /\/abs(?:tract)?[\/?]/.test(pub.sourceUrl)
        ? t.abstract
        : pub.sourceType === "title-search"
          ? t.searchSource
          : pub.sourceType === "index" || pub.sourceType === "repository"
            ? t.source
            : t.read;
  return (
    <article
      id={"publication-" + pub.id}
      data-publication-mode={mode}
      data-selected-publication={selected || undefined}
      tabIndex={selected ? -1 : undefined}
      className={
        mode === "card" || mode === "featured"
          ? "flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
          : "min-w-0 scroll-mt-24 py-6 first:pt-0 last:pb-0 [overflow-wrap:anywhere]" +
            (selected ? " rounded-xl bg-secondary/40 px-4 ring-2 ring-primary" : "")
      }
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
        {pub.journal}
        {pub.issue ? " · " + t.issue + " " + pub.issue : ""} · {pub.year}
      </p>
      <p className="mt-2 text-xs font-medium text-muted-foreground">
        {typeLabel}
        {pub.publicationType === "outreach" ? " · " + t.outreachOriginal : ""}
      </p>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground">
        {mode === "featured" ? (
          <Link
            href={publicationHref(pub)}
            className="rounded-sm hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ScientificText text={pub.title} />
          </Link>
        ) : (
          <a
            href={pub.doi ? "https://doi.org/" + pub.doi : pub.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary hover:underline"
          >
            <ScientificText text={pub.title} />
          </a>
        )}
      </h3>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {pub.authors.split(";").map((author, i) => (
          <span key={i}>
            {i > 0 ? "; " : ""}
            {isSebastianAuthor(author) ? (
              <strong className="font-semibold text-foreground">{author.trim()}</strong>
            ) : (
              author.trim()
            )}
          </span>
        ))}
      </p>
      {!compact && pub.publisher && (
        <p className="mt-2 text-xs text-muted-foreground">{pub.publisher}</p>
      )}
      {!compact && pub.page && (
        <p className="mt-2 text-xs text-muted-foreground">
          {t.page}: {pub.page}
        </p>
      )}
      {!compact && mode !== "featured" && (
        <p
          data-publication-summary
          className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground"
        >
          <ScientificText text={pub.summary[lang]} />
        </p>
      )}
      {mode === "card" && pub.researchAreas.length > 0 && (
        <ul
          aria-label={lang === "es" ? "Áreas de investigación" : "Research areas"}
          className="mt-5 flex flex-wrap gap-2"
        >
          {pub.researchAreas.map((id) => (
            <li key={id}>
              <a
                href={localizedHref("/publications?area=" + id, lang)}
                className="inline-block rounded-xl bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:underline"
              >
                {researchAreas[lang].find((a) => a.id === id)?.title}
              </a>
            </li>
          ))}
        </ul>
      )}
      {!compact && pub.publicationType === "outreach" && (
        <ul aria-label={lang === "es" ? "Temas" : "Topics"} className="mt-5 flex flex-wrap gap-2">
          {pub.keywords.map((k) => (
            <li key={k} className="rounded-full bg-secondary px-3 py-1.5 text-xs">
              <ScientificText text={k} />
            </li>
          ))}
        </ul>
      )}
      {!compact && (
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-4 text-sm font-semibold text-primary">
          <a
            href={pub.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:underline"
          >
            {sourceLabel}
            {pub.sourceType === "doi" ? " · DOI" : ""}
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          {pub.doi && pub.sourceUrl !== "https://doi.org/" + pub.doi && (
            <a
              href={"https://doi.org/" + pub.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              DOI
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
