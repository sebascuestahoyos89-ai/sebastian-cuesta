import type { ResearchId } from "./research";
export type PublicationType = "original-research" | "review" | "preprint" | "outreach";
export type SourceType =
  "doi" | "pubmed" | "publisher" | "repository" | "index" | "title-search" | "magazine-pdf";
export type VerificationStatus = "source-checked" | "catalogue-supplied" | "editorial-review";
export interface CatalogueRecord {
  id: string;
  sourceNumber: number;
  slug: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  publicationType: PublicationType;
  researchAreas: ResearchId[];
  summary: { en: string; es: string };
  keywords: string[];
  doi?: string;
  sourceUrl: string;
  sourceType: SourceType;
  verificationStatus: VerificationStatus;
  featured: boolean;
  featuredOrder?: number;
  issue?: string;
  page?: number;
  publisher?: string;
}
