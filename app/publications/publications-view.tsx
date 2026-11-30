"use client";
import { useState } from "react";
import { Container, PageHeader } from "@/components/site/primitives";
import { ResearchPublicationCard } from "@/components/site/ResearchPublicationCard";
import { filterPublications } from "@/content/publications";
import { architecture, researchAreas, type ResearchId } from "@/content/research";
import { useLang } from "@/lib/i18n";
import { profile } from "@/content/site";
export function PublicationsView() {
  const { lang } = useLang();
  const t = architecture[lang];
  const [query, setQuery] = useState("");
  const [areas, setAreas] = useState<ResearchId[]>([]);
  const [order, setOrder] = useState<"newest" | "oldest">("newest");
  const list = filterPublications(query, areas, order);
  function clear() {
    setQuery("");
    setAreas([]);
    setOrder("newest");
  }
  return (
    <>
      <PageHeader eyebrow={t.nav[3]} title={t.catalogue} intro={<p>{t.catalogueIntro}</p>} />
      <section className="py-12 sm:py-16">
        <Container>
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="grid gap-5 md:grid-cols-[1fr_auto]">
              <label className="text-sm font-semibold">
                {t.search}
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2.5 font-normal"
                />
              </label>
              <label className="text-sm font-semibold">
                {t.sort}
                <select
                  value={order}
                  onChange={(e) => setOrder(e.target.value as typeof order)}
                  className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2.5 font-normal"
                >
                  <option value="newest">{t.newest}</option>
                  <option value="oldest">{t.oldest}</option>
                </select>
              </label>
            </div>
            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">{t.all}</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {researchAreas[lang].map((a) => (
                  <label
                    key={a.id}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3 text-sm"
                  >
                    <input
                      className="mt-1 accent-primary"
                      type="checkbox"
                      checked={areas.includes(a.id)}
                      onChange={() =>
                        setAreas((prev) =>
                          prev.includes(a.id) ? prev.filter((id) => id !== a.id) : [...prev, a.id],
                        )
                      }
                    />
                    {a.title}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">{t.any}</p>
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
            {list.length} {t.count}
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {list.map((p) => (
              <ResearchPublicationCard key={p.doi} pub={p} />
            ))}
          </div>
          {!list.length && (
            <p className="rounded-xl border border-border p-8 text-center">{t.empty}</p>
          )}
          <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
            {t.catalogueNote}{" "}
            <a
              className="font-semibold text-primary hover:underline"
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Scholar
            </a>{" "}
            ·{" "}
            <a
              className="font-semibold text-primary hover:underline"
              href={profile.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
            >
              ORCID
            </a>
          </p>
        </Container>
      </section>
    </>
  );
}
