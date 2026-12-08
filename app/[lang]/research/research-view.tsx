"use client";
import Link from "@/components/site/LocalizedLink";
import { Container, PageHeader, SectionHeading } from "@/components/site/primitives";
import { ExpertiseIcon } from "@/components/site/ExpertiseIcon";
import { ScientificText } from "@/components/site/ScientificText";
import { architecture, researchAreas } from "@/content/research";
import { researchPage } from "@/content/research-page";
import { useLang } from "@/lib/i18n";
export function ResearchView() {
  const { lang } = useLang();
  const t = architecture[lang],
    copy = researchPage[lang];
  return (
    <>
      <PageHeader
        eyebrow={t.nav[2]}
        title={t.research}
        intro={
          <div className="space-y-4">
            {t.researchIntro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        }
      />
      {copy.areas.map((area) => {
        const metadata = researchAreas[lang].find((a) => a.id === area.id)!;
        return (
          <section
            key={area.id}
            id={area.id}
            className="scroll-mt-24 border-t border-border py-12 sm:py-16"
          >
            <Container>
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-accent text-primary-foreground">
                  <ExpertiseIcon name={metadata.icon} className="h-6 w-6" />
                </div>
                <h2 className="max-w-3xl font-display text-2xl font-bold sm:text-3xl">
                  {metadata.title}
                </h2>
              </div>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
                {area.description}
              </p>
              <h3 className="mt-6 font-semibold">{copy.methods}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {area.methods.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <Link
                href={"/publications?area=" + area.id}
                className="mt-6 inline-block rounded-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {copy.related} →
              </Link>
            </Container>
          </section>
        );
      })}
      <section
        id="technical-expertise"
        className="scroll-mt-24 border-t border-border py-12 sm:py-16"
      >
        <Container>
          <SectionHeading eyebrow={copy.applied} title={copy.industrialTitle} />
          <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
            {copy.industrialDescription}
          </p>
          <h3 className="mt-6 font-semibold">{copy.methods}</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {copy.industrialMethods.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </Container>
      </section>
      <section
        id="current-research"
        className="scroll-mt-24 border-t border-border bg-secondary/30 py-12 sm:py-16"
      >
        <Container>
          <SectionHeading eyebrow={t.current} title={copy.currentTitle} />
          <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
            <ScientificText text={copy.currentDescription} />
          </p>
        </Container>
      </section>
    </>
  );
}
