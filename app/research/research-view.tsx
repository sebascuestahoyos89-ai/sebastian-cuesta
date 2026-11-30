"use client";
import Link from "next/link";
import { Container, PageHeader, SectionHeading } from "@/components/site/primitives";
import { ExpertiseCard } from "@/components/site/ExpertiseCard";
import { ExpertiseIcon } from "@/components/site/ExpertiseIcon";
import { publications } from "@/content/publications";
import { architecture, researchAreas } from "@/content/research";
import { catalogueUi } from "@/content/catalogue-ui";
import { useLang } from "@/lib/i18n";
export function ResearchView() {
  const { lang, content } = useLang();
  const t = architecture[lang];
  const current = content.projects.find((p) => p.draft)!;
  return (
    <>
      <PageHeader
        eyebrow={t.nav[2]}
        title={t.research}
        intro={<p>{content.ui.research.intro}</p>}
      />
      <section className="py-10">
        <Container>
          <nav
            aria-label={lang === "es" ? "Áreas de investigación" : "Research areas"}
            className="grid gap-3 sm:grid-cols-2"
          >
            {researchAreas[lang].map((a, i) => (
              <a
                key={a.id}
                href={`/publications?area=${a.id}`}
                className="rounded-xl border border-border bg-card p-4 text-sm font-semibold text-primary hover:bg-secondary"
              >
                0{i + 1} · {a.title}
              </a>
            ))}
          </nav>
        </Container>
      </section>
      {researchAreas[lang].map((a, i) => {
        const project = a.project >= 0 ? content.projects[a.project] : undefined;
        const related = publications.filter((p) => p.researchAreas.includes(a.id));
        return (
          <section
            key={a.id}
            id={a.id}
            className="scroll-mt-24 border-t border-border py-14 sm:py-20"
          >
            <Container>
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-accent text-primary-foreground">
                  <ExpertiseIcon name={a.icon} className="h-6 w-6" />
                </div>
                <h2 className="max-w-3xl font-display text-2xl font-bold sm:text-3xl">
                  <Link
                    href={`/publications?area=${a.id}`}
                    className="hover:text-primary hover:underline"
                  >
                    {a.title}
                  </Link>
                </h2>
              </div>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{a.text}</p>
              <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold">{t.focus}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {a.question}
                    </p>
                    {project && (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {project.whyItMatters}
                      </p>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">{t.findings}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {a.finding}
                    </p>
                    <a
                      className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                      href={`https://doi.org/${["10.1038/s41589-024-01657-7", "10.1021/acs.jcim.2c01367", "10.1002/jcc.26501", "10.1007/s00726-021-02986-w"][i]}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.publication} ↗
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold">{t.opportunities}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {a.collaboration}
                    </p>
                    {project && (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {project.relevance}
                      </p>
                    )}
                    <Link
                      className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                      href="/collaborate"
                    >
                      {t.nav[4]} →
                    </Link>
                  </div>
                </div>
                <aside className="rounded-2xl border border-border bg-secondary/30 p-6">
                  <h3 className="font-semibold">{t.methods}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    {(project?.methods ?? a.keywords).map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  {project && (
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {project.approach}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(project?.skills ?? a.keywords).map((k) => (
                      <span key={k} className="rounded-full bg-secondary px-3 py-1 text-xs">
                        {k}
                      </span>
                    ))}
                  </div>
                </aside>
              </div>
              <div className="mt-8">
                <h3 className="font-semibold">{t.related}</h3>
                <Link
                  href={"/publications?area=" + a.id}
                  className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  {catalogueUi[lang].areaLink} →
                </Link>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {related.slice(0, 3).map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/publications?area=${a.id}#publication-${p.id}`}
                        className="block rounded-xl border border-border p-4 text-sm leading-relaxed hover:border-primary"
                      >
                        <span className="text-xs text-primary">
                          {p.journal} · {p.year}
                        </span>
                        <span className="mt-1 block font-semibold">{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        );
      })}
      <section
        id="current-research"
        className="scroll-mt-24 border-t border-border bg-secondary/30 py-14"
      >
        <Container>
          <SectionHeading eyebrow={t.current} title={current.title} />
          <p className="mt-5 max-w-3xl text-muted-foreground">{current.short}</p>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            {current.question} {current.approach}
          </p>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{current.outputs}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {current.methods.map((m) => (
              <li key={m} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs">
                {m}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section
        id="technical-expertise"
        className="scroll-mt-24 border-t border-border py-14 sm:py-20"
      >
        <Container>
          <SectionHeading eyebrow={t.nav[2]} title={t.technical} />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {content.expertiseAreas.map((a) => (
              <ExpertiseCard key={a.title} icon={a.icon} title={a.title} keywords={a.keywords} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
