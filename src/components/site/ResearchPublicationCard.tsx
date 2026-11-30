"use client";
import { ExternalLink } from "lucide-react";
import type { PublicationRecord } from "@/content/publications";
import { architecture, researchAreas } from "@/content/research";
import { useLang } from "@/lib/i18n";
export function ResearchPublicationCard({ pub }: { pub: PublicationRecord }) {
  const { lang } = useLang();
  const t = architecture[lang];
  return (
    <article
      id={`publication-${pub.id}`}
      className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
        {pub.journal} · {pub.year}
        {pub.kind === "review" ? (lang === "es" ? " · Revisión" : " · Review") : ""}
      </p>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground">
        {pub.title}
      </h3>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{pub.authors}</p>
      <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">
        {pub.summary[lang]}
      </p>
      <ul
        aria-label={lang === "es" ? "Áreas de investigación" : "Research areas"}
        className="mt-5 flex flex-wrap gap-2"
      >
        {pub.areas.map((id) => (
          <li key={id}>
            <a
              href={`/research#${id}`}
              className="inline-block rounded-xl bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:underline"
            >
              {researchAreas[lang].find((a) => a.id === id)?.title}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-4 text-sm font-semibold text-primary">
        <a
          href={pub.abstractUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:underline"
        >
          {t.abstract}
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
        <a
          href={`https://doi.org/${pub.doi}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:underline"
        >
          {t.publication}
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
