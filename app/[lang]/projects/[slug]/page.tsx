import { permanentRedirect } from "next/navigation";
const destinations: Record<string, string> = {
  "enzyme-engineering-biosynthesis": "biocatalysis",
  "computational-ai-drug-discovery": "computational",
  "molecular-mechanisms-reactivity": "mechanisms",
  "membrane-proteins-nutrient-acquisition": "current-research",
};
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect("/research" + (destinations[slug] ? "#" + destinations[slug] : ""));
}
