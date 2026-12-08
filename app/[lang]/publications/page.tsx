import { pageMetadata } from "@/lib/seo";
import { localizedHref, type SiteLanguage } from "@/lib/routing";
import { PublicationsView } from "./publications-view";
import { publications } from "@/content/publications";
import { connection } from "next/server";
export async function generateMetadata({ params }: { params: Promise<{ lang: SiteLanguage }> }) {
  const { lang } = await params;
  return pageMetadata("/publications", lang);
}
export default async function Page({
  searchParams,
  params,
}: {
  params: Promise<{ lang: SiteLanguage }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await searchParams;
  const { lang } = await params;
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name:
      lang === "es"
        ? "Publicaciones científicas — Sebastian Cuesta Hoyos"
        : "Scientific Publications — Sebastian Cuesta Hoyos",
    inLanguage: lang,
    url: "https://sebastiancuesta.com" + localizedHref("/publications", lang),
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
      <PublicationsView />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
