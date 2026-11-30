import records from "./publications.json";
import type { ResearchId } from "./research";
export type PublicationRecord = Omit<(typeof records)[number], "areas"> & { areas: ResearchId[] };
export const publications = records as PublicationRecord[];
export const selectedPublications = [8, 13, 20, 26].map((id) =>
  publications.find((p) => p.id === id)!,
);
export function filterPublications(query: string, areas: ResearchId[], order: "newest" | "oldest") {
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
        (!areas.length || p.areas.some((area) => areas.includes(area))) &&
        terms.every((term) => text.includes(term))
      );
    })
    .sort(
      (a, b) =>
        (order === "newest" ? b.year - a.year : a.year - b.year) || a.title.localeCompare(b.title),
    );
}
