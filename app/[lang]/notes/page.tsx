import { NotesView } from "./notes-view";
import { pageMetadata } from "@/lib/seo";
import type { SiteLanguage } from "@/lib/routing";
export async function generateMetadata({ params }: { params: Promise<{ lang: SiteLanguage }> }) {
  const { lang } = await params;
  return pageMetadata("/notes", lang);
}
export default function Page() {
  return <NotesView />;
}
