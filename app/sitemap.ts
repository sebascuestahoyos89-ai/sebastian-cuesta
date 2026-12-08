import type { MetadataRoute } from "next";
import { SITE_URL, indexablePaths } from "@/lib/seo";
import { localizedHref } from "@/lib/routing";
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.flatMap((path) =>
    (["en", "es"] as const).map((lang) => ({
      url: SITE_URL + localizedHref(path, lang),
      changeFrequency: "monthly",
      priority: path === "/" ? 1 : 0.8,
      alternates: { languages: { en: SITE_URL + path, es: SITE_URL + localizedHref(path, "es") } },
    })),
  );
}
