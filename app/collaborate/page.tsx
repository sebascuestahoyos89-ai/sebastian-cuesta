import type { Metadata } from "next";
import { ContactView } from "../contact/contact-view";
export const metadata: Metadata = {
  title: "Collaborate — Sebastian Cuesta Hoyos",
  description:
    "Academic collaboration, scientific consultancy and industry partnerships across computational chemistry, biocatalysis and pharmaceutical R&D.",
  alternates: { canonical: "/collaborate" },
  openGraph: { title: "Collaborate — Sebastian Cuesta Hoyos", url: "/collaborate" },
};
export default function Page() {
  return <ContactView />;
}
