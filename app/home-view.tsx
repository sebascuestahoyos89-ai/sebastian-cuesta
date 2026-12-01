"use client";

import Link from "next/link";
import {
  Download,
  Linkedin,
  Mail,
  Award,
  FileText,
  Clock,
  FlaskConical,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import headshot from "@/assets/headshot.jpg";
import { Container, SectionHeading } from "@/components/site/primitives";
import { LinkButton, AnchorButton } from "@/components/site/buttons";
import { ResearchPublicationCard } from "@/components/site/ResearchPublicationCard";
import { selectedPublications } from "@/content/publications";
import { researchAreas, architecture } from "@/content/research";
import { ExpertiseIcon } from "@/components/site/ExpertiseIcon";
import { profile } from "@/content/site";
import { useLang } from "@/lib/i18n";

const credIcons = [FlaskConical, Award, Clock, BriefcaseBusiness, FileText];

export function HomeView() {
  const { content, lang } = useLang();
  const t = content.ui.home;
  const a = architecture[lang];
  const featured = selectedPublications;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroBg.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
          width={1600}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-80" aria-hidden="true" />
        <Container className="relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
              {content.profile.role}
            </p>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] text-foreground sm:text-4xl md:text-5xl">
              {t.heroTitlePre} <span className="text-gradient">{t.heroTitleAccent}</span>{" "}
              {t.heroTitlePost}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.heroIntro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to="/research">{a.nav[2]}</LinkButton>
              <LinkButton to="/about" variant="outline">
                {content.ui.nav.about}
              </LinkButton>
              <AnchorButton
                href={lang === "es" ? profile.links.cvEs : profile.links.cv}
                variant="soft"
              >
                <Download className="h-4 w-4" /> {content.ui.common.downloadCv}
              </AnchorButton>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xs animate-fade-up">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-accent opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <img
                src={headshot.src}
                alt="Sebastian Cuesta Hoyos"
                className="aspect-[4/5] w-full object-cover"
                width={800}
                height={1000}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Credibility strip */}
      <section className="border-b border-border bg-card">
        <Container className="py-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[4, 1, 2, 3, 0]
              .map((index) => content.credibility[index])
              .map((item, i) => {
                const Icon = credIcons[i % credIcons.length];
                return (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-sm font-medium leading-snug text-foreground">{item}</span>
                  </div>
                );
              })}
          </div>
        </Container>
      </section>

      {/* Focus areas */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title={
              <Link
                href="/research"
                className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {a.research}
              </Link>
            }
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {researchAreas[lang].map((c) => (
              <div
                key={c.title}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-accent text-primary-foreground">
                  <ExpertiseIcon name={c.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{c.title}</h3>
                <div className="mb-5 mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {c.keywords.map((k) => (
                    <span
                      key={k}
                      className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {k}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/publications?area=${c.id}`}
                  className="inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {content.ui.common.readMore} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured projects */}
      <section className="border-y border-border bg-secondary/30 py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title={
                <Link
                  href="/publications"
                  className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {a.selected}
                </Link>
              }
            />
            <LinkButton to="/publications" variant="outline">
              {a.allPublications}
            </LinkButton>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <ResearchPublicationCard key={p.id} pub={p} mode="featured" />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-hero p-8 text-center shadow-card sm:p-14">
            <h2 className="mx-auto max-w-2xl text-2xl font-bold text-foreground sm:text-3xl">
              {t.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              {t.ctaText}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <LinkButton to="/collaborate">
                <Mail className="h-4 w-4" /> {a.nav[4]}
              </LinkButton>
              <AnchorButton
                href={lang === "es" ? profile.links.cvEs : profile.links.cv}
                variant="outline"
              >
                <Download className="h-4 w-4" /> {content.ui.common.viewCv}
              </AnchorButton>
              <AnchorButton href={profile.links.linkedin} variant="outline">
                <Linkedin className="h-4 w-4" /> {content.ui.common.connectLinkedin}
              </AnchorButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
