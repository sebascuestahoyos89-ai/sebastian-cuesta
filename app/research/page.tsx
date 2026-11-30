import type { Metadata } from "next";
import { ResearchView } from "./research-view";
export const metadata: Metadata = {
  title: "Research — Sebastian Cuesta Hoyos",
  description:
    "Four connected research areas: enzyme discovery and biocatalysis, computational chemistry and AI, molecular mechanisms, and antimicrobial discovery.",
  alternates: { canonical: "/research" },
  openGraph: { title: "Research — Sebastian Cuesta Hoyos", url: "/research" },
};
export default function Page() {
  return <ResearchView />;
}
