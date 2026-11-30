import type { Metadata } from "next";
import { PublicationsView } from "./publications-view";
import { publications } from "@/content/publications";
import { researchIds, type ResearchId } from "@/content/research";
export const metadata: Metadata = {
  title: "Scientific Publications — Sebastian Cuesta Hoyos",
  description:
    "Original research articles, reviews and preprints across computational chemistry, chemical biology, biocatalysis, molecular mechanisms and therapeutic discovery.",
  alternates: { canonical: "/publications" },
  openGraph: { title: "Scientific Publications — Sebastian Cuesta Hoyos", url: "/publications" },
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const requested = Array.isArray(params.area) ? params.area : params.area ? [params.area] : [];
  const areas = [
    ...new Set(requested.filter((a): a is ResearchId => researchIds.includes(a as ResearchId))),
  ];
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Scientific Publications — Sebastian Cuesta Hoyos",
    url: "https://sebastiancuesta.com/publications",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: publications.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "ScholarlyArticle",
          name: p.title,
          datePublished: String(p.year),
          ...(p.doi ? { identifier: p.doi } : {}),
          url: p.sourceUrl,
          creativeWorkStatus:
            p.publicationType === "preprint"
              ? "Preprint"
              : p.publicationType === "review"
                ? "Review article"
                : "Original research article",
          isPartOf: { "@type": "CreativeWork", name: p.journal },
        },
      })),
    },
  };
  return (
    <>
      <PublicationsView key={areas.join(",")} initialAreas={areas} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
