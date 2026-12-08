"use client";

import Link from "@/components/site/LocalizedLink";
import { researchAreas, type ResearchId } from "@/content/research";
import { useLang } from "@/lib/i18n";

export function ResearchAreaNavigation({
  selected = [],
  showAll = false,
}: {
  selected?: ResearchId[];
  showAll?: boolean;
}) {
  const { lang } = useLang();
  const base =
    "flex min-h-12 items-center rounded-xl border px-4 py-3 text-sm font-semibold transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
  return (
    <nav aria-label={lang === "es" ? "Áreas de investigación" : "Research areas"}>
      {showAll && (
        <Link
          href="/publications"
          aria-current={selected.length === 0 ? "page" : undefined}
          className={
            base +
            " mb-3 w-fit " +
            (selected.length === 0
              ? "border-primary bg-primary text-primary-foreground hover:text-foreground"
              : "border-border bg-card text-primary")
          }
        >
          {lang === "es" ? "Todas las publicaciones" : "All Publications"}
        </Link>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {researchAreas[lang].map((area) => (
          <Link
            key={area.id}
            href={`/publications?area=${area.id}`}
            aria-current={selected.includes(area.id) ? "page" : undefined}
            className={
              base +
              " " +
              (selected.includes(area.id)
                ? "border-primary bg-secondary text-foreground"
                : "border-border bg-card text-primary")
            }
          >
            {area.title}
          </Link>
        ))}
      </div>
    </nav>
  );
}
