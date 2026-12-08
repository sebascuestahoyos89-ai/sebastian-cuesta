import { ContactView } from "../contact/contact-view";
import { pageMetadata } from "@/lib/seo";
import type { SiteLanguage } from "@/lib/routing";
export async function generateMetadata({ params }: { params: Promise<{ lang: SiteLanguage }> }) {
  const { lang } = await params;
  return pageMetadata("/collaborate", lang);
}
export default function Page() {
  return <ContactView />;
}
