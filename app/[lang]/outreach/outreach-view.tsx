"use client";
import { Container, PageHeader } from "@/components/site/primitives";
import { ResearchPublicationCard } from "@/components/site/ResearchPublicationCard";
import { outreachPublications } from "@/content/publications";
import { catalogueUi } from "@/content/catalogue-ui";
import { useLang } from "@/lib/i18n";
export function OutreachView() {
  const { lang } = useLang();
  const t = catalogueUi[lang];
  return (
    <>
      <PageHeader
        eyebrow={lang === "es" ? "Divulgación" : "Outreach"}
        title={t.outreach}
        intro={<p>{t.outreachIntro}</p>}
      />
      <section className="py-12 sm:py-16">
        <Container>
          <h2 className="sr-only">Nuestra Ciencia</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {outreachPublications.map((p) => (
              <ResearchPublicationCard key={p.id} pub={p} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
