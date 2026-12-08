"use client";
import Link from "@/components/site/LocalizedLink";
import { ResearchAreaNavigation } from "@/components/site/ResearchAreaNavigation";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Container, PageHeader } from "@/components/site/primitives";
import { ResearchPublicationCard } from "@/components/site/ResearchPublicationCard";
import { filterPublications, publications, resolvePublication } from "@/content/publications";
import type { PublicationType } from "@/content/catalogue-types";
import { architecture, researchIds, type ResearchId } from "@/content/research";
import { catalogueUi } from "@/content/catalogue-ui";
import { useLang } from "@/lib/i18n";
import { localizedHref } from "@/lib/routing";
const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);
export function PublicationsView() {
  const { lang } = useLang();
  const t = architecture[lang],
    c = catalogueUi[lang];
  const searchParams = useSearchParams();
  const selected = resolvePublication(searchParams.get("publication"));
  useEffect(() => {
    if (!selected) return;
    const article = document.getElementById("publication-" + selected.id);
    article?.focus({ preventScroll: true });
    article?.scrollIntoView({ block: "start" });
  }, [selected]);
  const areas = [
    ...new Set(
      searchParams
        .getAll("area")
        .filter((id): id is ResearchId => researchIds.includes(id as ResearchId)),
    ),
  ];
  const [order, setOrder] = useState<"newest" | "oldest">("newest");
  const [year, setYear] = useState("");
  const [type, setType] = useState<"all" | Exclude<PublicationType, "outreach">>("all");
  const list = filterPublications("", areas, order, {
    year: year ? Number(year) : undefined,
    publicationType: type === "all" ? undefined : type,
  });
  if (selected && !list.some((publication) => publication.id === selected.id))
    list.unshift(selected);
  const typeOptions = [
    { value: "all", label: c.allTypes },
    { value: "original-research", label: c.original },
    { value: "review", label: c.review },
    { value: "preprint", label: c.preprint },
  ] as const;
  function clear() {
    window.history.pushState(null, "", localizedHref("/publications", lang));
    setOrder("newest");
    setYear("");
    setType("all");
  }
  return (
    <>
      <PageHeader eyebrow={t.nav[3]} title={c.heading} intro={<p>{c.intro}</p>} />
      <section className="py-12 sm:py-16">
        <Container>
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <fieldset>
              <legend className="text-sm font-semibold">{c.type}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {typeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={type === option.value}
                    onClick={() => setType(option.value)}
                    className={
                      "rounded-full border px-4 py-2 text-sm font-medium " +
                      (type === option.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:text-foreground")
                    }
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                {c.year}
                <select
                  name="publication-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2.5 font-normal"
                >
                  <option value="">{c.allYears}</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                {t.sort}
                <select
                  name="publication-sort"
                  value={order}
                  onChange={(e) => setOrder(e.target.value as typeof order)}
                  className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2.5 font-normal"
                >
                  <option value="newest">{t.newest}</option>
                  <option value="oldest">{t.oldest}</option>
                </select>
              </label>
            </div>
            <div className="mt-6">
              <h2 className="mb-3 text-sm font-semibold">{c.areas}</h2>
              <ResearchAreaNavigation selected={areas} showAll />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={clear}
                className="text-sm font-semibold text-primary hover:underline"
              >
                {t.clear}
              </button>
            </div>
          </div>
          <p role="status" aria-live="polite" className="my-6 text-sm text-muted-foreground">
            {list.length}{" "}
            {list.length === 1 ? (lang === "es" ? "publicación" : "publication") : t.count}
          </p>
          <h2 className="sr-only">
            {lang === "es" ? "Resultados de publicaciones" : "Publication results"}
          </h2>
          <div className="divide-y divide-border">
            {list.map((p) => (
              <ResearchPublicationCard
                key={p.id}
                pub={p}
                mode={areas.length || selected?.id === p.id ? "expanded" : "compact"}
                selected={selected?.id === p.id}
              />
            ))}
          </div>
          {!list.length && (
            <p className="rounded-xl border border-border p-8 text-center">{t.empty}</p>
          )}
          <section className="mt-12 rounded-2xl border border-border bg-secondary/30 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold">{c.outreach}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {c.outreachIntro}
            </p>
            <Link
              href="/outreach"
              className="mt-5 inline-block font-semibold text-primary hover:underline"
            >
              {c.outreachLink} →
            </Link>
          </section>
        </Container>
      </section>
    </>
  );
}
