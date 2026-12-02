"use client";
import { GraduationCap, FlaskConical } from "lucide-react";
import { Container } from "./primitives";
import { useLang } from "@/lib/i18n";
const copy = {
  en: [
    [
      "Academic Collaboration",
      "Joint research, interdisciplinary projects, scientific proposals, research mentoring and experimental/computational collaborations.",
    ],
    [
      "Industry Research & Innovation",
      "Computational modelling, drug discovery, analytical method development, biocatalysis, pharmaceutical formulation and R&D support.",
    ],
  ],
  es: [
    [
      "Colaboración académica",
      "Investigación conjunta, proyectos interdisciplinarios, propuestas científicas, mentoría en investigación y colaboraciones experimentales y computacionales.",
    ],
    [
      "Investigación e innovación con la industria",
      "Modelado computacional, descubrimiento de fármacos, desarrollo de métodos analíticos, biocatálisis, formulación farmacéutica y apoyo en I+D.",
    ],
  ],
};
export function CollaborationOptions() {
  const { lang } = useLang();
  return (
    <section className="border-b border-border py-12 sm:py-16">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {copy[lang].map(([title, description], i) => {
            const Icon = i === 0 ? GraduationCap : FlaskConical;
            return (
              <article
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8"
              >
                <Icon aria-hidden="true" strokeWidth={2} className="h-8 w-8 text-primary" />
                <h2 className="mt-4 font-display text-2xl font-bold">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
