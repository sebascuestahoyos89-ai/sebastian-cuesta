"use client";
import { ExternalLink } from "lucide-react";
import { isSebastianAuthor, type PublicationRecord } from "@/content/publications";
import { researchAreas } from "@/content/research";
import { catalogueUi } from "@/content/catalogue-ui";
import { useLang } from "@/lib/i18n";
import { ScientificText } from "./ScientificText";
export function ResearchPublicationCard({ pub }: { pub: PublicationRecord }) {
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
      className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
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
        <ScientificText text={pub.title} />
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
      {pub.publisher && <p className="mt-2 text-xs text-muted-foreground">{pub.publisher}</p>}
      {pub.page && (
        <p className="mt-2 text-xs text-muted-foreground">
          {t.page}: {pub.page}
        </p>
      )}
      <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">
        <ScientificText text={pub.summary[lang]} />
      </p>
      {pub.researchAreas.length > 0 && (
        <ul
          aria-label={lang === "es" ? "Áreas de investigación" : "Research areas"}
          className="mt-5 flex flex-wrap gap-2"
        >
          {pub.researchAreas.map((id) => (
            <li key={id}>
              <a
                href={"/research#" + id}
                className="inline-block rounded-xl bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:underline"
              >
                {researchAreas[lang].find((a) => a.id === id)?.title}
              </a>
            </li>
          ))}
        </ul>
      )}
      {pub.publicationType === "outreach" && (
        <ul aria-label={lang === "es" ? "Temas" : "Topics"} className="mt-5 flex flex-wrap gap-2">
          {pub.keywords.map((k) => (
            <li key={k} className="rounded-full bg-secondary px-3 py-1.5 text-xs">
              <ScientificText text={k} />
            </li>
          ))}
        </ul>
      )}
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
    </article>
  );
}
