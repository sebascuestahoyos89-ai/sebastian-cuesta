import type { Metadata } from "next";
import { OutreachView } from "./outreach-view";
export const metadata: Metadata = {
  title: "Science Communication & Outreach — Sebastian Cuesta Hoyos",
  description:
    "Five accessible Nuestra Ciencia articles on chemistry, molecular modelling, artificial intelligence and pharmaceutical research, with links to the original PUCE magazine PDFs.",
  alternates: { canonical: "/outreach" },
  openGraph: {
    title: "Science Communication & Outreach — Sebastian Cuesta Hoyos",
    url: "/outreach",
  },
};
export default function Page() {
  return <OutreachView />;
}
