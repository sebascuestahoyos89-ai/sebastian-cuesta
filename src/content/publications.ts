import { catalogue } from "./catalogue-data";
import type { CatalogueRecord, PublicationType } from "./catalogue-types";
import type { ResearchId } from "./research";
export type PublicationRecord = CatalogueRecord;
export { catalogue };
export const publications = catalogue.filter((p) => p.publicationType !== "outreach");
export const outreachPublications = catalogue.filter((p) => p.publicationType === "outreach");
export const selectedPublications = publications
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
export function resolvePublication(value: string | null) {
  return publications.find((publication) => publication.slug === value || publication.id === value);
}
export function publicationHref(publication: Pick<PublicationRecord, "slug">) {
  return "/publications?publication=" + encodeURIComponent(publication.slug);
}
export function filterPublications(
  query: string,
  areas: ResearchId[],
  order: "newest" | "oldest",
  options: { year?: number; publicationType?: Exclude<PublicationType, "outreach"> } = {},
) {
  const normalize = (text: string) =>
    text
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  return publications
    .filter((p) => {
      const text = normalize(
        [p.title, p.authors, p.journal, p.doi, ...p.keywords, p.summary.en, p.summary.es].join(" "),
      );
      return (
        (!areas.length || p.researchAreas.some((a) => areas.includes(a))) &&
        (!options.year || p.year === options.year) &&
        (!options.publicationType || p.publicationType === options.publicationType) &&
        terms.every((term) => text.includes(term))
      );
    })
    .sort(
      (a, b) =>
        (order === "newest" ? b.year - a.year : a.year - b.year) || a.title.localeCompare(b.title),
    );
}
export function isSebastianAuthor(author: string) {
  return /^(?:Cuesta(?:[- ]Hoyos)?[,]?\s*S(?:\.|ebasti[aá]n|\s|$)|Sebasti[aá]n(?:\s+A(?:dolfo)?\.?)?\s+Cuesta(?:[- ]Hoyos)?)/i.test(
    author.trim(),
  );
}
