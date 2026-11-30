import type { Metadata } from "next";
import { PublicationsView } from "./publications-view";
import { publications } from "@/content/publications";
export const metadata: Metadata = {
  title: "Publications — Sebastian Cuesta Hoyos",
  description:
    "Explore publications in biocatalysis, computational chemistry, molecular mechanisms and anti-infective discovery, with research summaries and official article links.",
  alternates: { canonical: "/publications" },
  openGraph: { title: "Publications — Sebastian Cuesta Hoyos", url: "/publications" },
};
export default function Page() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Publications — Sebastian Cuesta Hoyos",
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
          identifier: p.doi,
          url: "https://doi.org/" + p.doi,
          isPartOf: { "@type": "Periodical", name: p.journal },
        },
      })),
    },
  };
  return (
    <>
      <PublicationsView />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
