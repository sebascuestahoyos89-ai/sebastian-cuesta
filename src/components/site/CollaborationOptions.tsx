"use client";
import { FlaskConical, BriefcaseBusiness } from "lucide-react";
import { Container } from "./primitives";
import { useLang } from "@/lib/i18n";
const copy = {
  en: {
    academic: "Academic Collaboration",
    industry: "Scientific Consultancy & Industry Partnerships",
    academicIntro:
      "Connect complementary expertise to develop rigorous, interdisciplinary science.",
    industryIntro:
      "Discuss a defined scientific challenge and where computational and experimental expertise can contribute.",
    academicItems: [
      "Joint research projects",
      "Interdisciplinary collaborations",
      "Research proposals and fellowships",
      "Computational and experimental collaboration",
      "Scientific mentoring and capacity building",
    ],
    industryItems: [
      "Computational chemistry and modelling",
      "Drug discovery and molecular simulations",
      "Machine-learning applications",
      "Biocatalysis and enzyme characterisation",
      "Pharmaceutical R&D",
      "Analytical method development",
      "Technology transfer and technical advisory work",
    ],
    note: "Consultancy enquiries are discussed in a personal professional capacity, subject to relevant institutional policies and any required approvals. University affiliation does not imply endorsement of private services.",
    cta: "Discuss an enquiry",
  },
  es: {
    academic: "Colaboración académica",
    industry: "Consultoría científica y colaboraciones con la industria",
    academicIntro:
      "Conectar conocimientos complementarios para desarrollar ciencia rigurosa e interdisciplinaria.",
    industryIntro:
      "Conversar sobre un reto científico definido y cómo pueden contribuir los enfoques computacionales y experimentales.",
    academicItems: [
      "Proyectos de investigación conjuntos",
      "Colaboraciones interdisciplinarias",
      "Propuestas de investigación y becas",
      "Colaboración computacional y experimental",
      "Mentoría científica y desarrollo de capacidades",
    ],
    industryItems: [
      "Química computacional y modelado",
      "Descubrimiento de fármacos y simulaciones moleculares",
      "Aplicaciones de aprendizaje automático",
      "Biocatálisis y caracterización de enzimas",
      "I+D farmacéutica",
      "Desarrollo de métodos analíticos",
      "Transferencia tecnológica y asesoría técnica",
    ],
    note: "Las consultas de consultoría se consideran a título profesional personal, sujetas a las políticas institucionales y autorizaciones pertinentes. La afiliación universitaria no implica respaldo a servicios privados.",
    cta: "Conversar sobre una consulta",
  },
};
export function CollaborationOptions() {
  const { lang } = useLang();
  const t = copy[lang];
  return (
    <section className="border-b border-border py-12 sm:py-16">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: t.academic,
              intro: t.academicIntro,
              items: t.academicItems,
              Icon: FlaskConical,
            },
            {
              title: t.industry,
              intro: t.industryIntro,
              items: t.industryItems,
              Icon: BriefcaseBusiness,
            },
          ].map(({ title, intro, items, Icon }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8"
            >
              <Icon aria-hidden="true" className="h-8 w-8 text-primary" />
              <h2 className="mt-4 font-display text-2xl font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{intro}</p>
              <ul className="my-5 flex-1 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <a href="#enquiry" className="text-sm font-semibold text-primary hover:underline">
                {t.cta} →
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-xs leading-relaxed text-muted-foreground">{t.note}</p>
      </Container>
    </section>
  );
}
