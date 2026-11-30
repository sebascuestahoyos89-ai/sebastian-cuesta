import type { MetadataRoute } from "next";
const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sebastiancuesta.com").origin;
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/research", "/publications", "/collaborate", "/outreach"].map((path) => ({
    url: SITE_URL + path,
    changeFrequency: "monthly",
    priority: path ? 0.8 : 1,
  }));
}
