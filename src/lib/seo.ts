import type { Metadata } from "next";
import { localizedHref, type SiteLanguage } from "./routing";

export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sebastiancuesta.com")
  .origin;
export const indexablePaths = [
  "/",
  "/about",
  "/research",
  "/publications",
  "/collaborate",
  "/outreach",
] as const;

const copy = {
  en: {
    "/": [
      "Sebastian Cuesta Hoyos | Chemist & Chemical Biologist",
      "Chemist and chemical biologist combining computational chemistry, enzyme engineering, biochemical methods and pharmaceutical R&D to accelerate the discovery of therapeutic molecules.",
    ],
    "/about": [
      "About — Sebastian Cuesta Hoyos",
      "Biography and scientific background of Sebastian Cuesta Hoyos, integrating computational chemistry, pharmaceutical R&D, biocatalysis and experimental biochemistry.",
    ],
    "/research": [
      "Research — Sebastian Cuesta Hoyos",
      "Four connected research areas: enzyme discovery and biocatalysis, computational chemistry and AI, molecular mechanisms, and antimicrobial discovery.",
    ],
    "/publications": [
      "Scientific Publications — Sebastian Cuesta Hoyos",
      "Original research articles, reviews and preprints across computational chemistry, chemical biology, biocatalysis, molecular mechanisms and therapeutic discovery.",
    ],
    "/collaborate": [
      "Scientific Collaboration — Sebastian Cuesta Hoyos",
      "Discuss academic collaborations, research and development enquiries, and industry research partnerships in computational chemistry, biocatalysis and pharmaceutical R&D.",
    ],
    "/outreach": [
      "Science Communication & Outreach — Sebastian Cuesta Hoyos",
      "Five accessible Nuestra Ciencia articles on chemistry, molecular modelling, artificial intelligence and pharmaceutical research, with links to the original PUCE magazine PDFs.",
    ],
    "/notes": ["Notes — Sebastian Cuesta Hoyos", "Scientific notes."],
  },
  es: {
    "/": [
      "Sebastian Cuesta Hoyos | Químico y biólogo químico",
      "Químico y biólogo químico que combina química computacional, ingeniería de enzimas, métodos bioquímicos e I+D farmacéutica para avanzar en el descubrimiento de moléculas terapéuticas.",
    ],
    "/about": [
      "Acerca de — Sebastian Cuesta Hoyos",
      "Trayectoria científica de Sebastian Cuesta Hoyos, que integra química computacional, I+D farmacéutica, biocatálisis y bioquímica experimental.",
    ],
    "/research": [
      "Investigación — Sebastian Cuesta Hoyos",
      "Cuatro áreas conectadas: descubrimiento de enzimas y biocatálisis, química computacional e inteligencia artificial, mecanismos moleculares y descubrimiento de antimicrobianos.",
    ],
    "/publications": [
      "Publicaciones científicas — Sebastian Cuesta Hoyos",
      "Artículos de investigación, revisiones y prepublicaciones sobre química computacional, biología química, biocatálisis, mecanismos moleculares y descubrimiento terapéutico.",
    ],
    "/collaborate": [
      "Colaboración científica — Sebastian Cuesta Hoyos",
      "Contacto para colaboraciones académicas, consultas de investigación y desarrollo y alianzas de investigación con la industria en química computacional, biocatálisis e I+D farmacéutica.",
    ],
    "/outreach": [
      "Comunicación y divulgación científica — Sebastian Cuesta Hoyos",
      "Cinco artículos de Nuestra Ciencia sobre química, modelado molecular, inteligencia artificial e investigación farmacéutica, con enlaces a los PDF originales de la revista de la PUCE.",
    ],
    "/notes": ["Notas — Sebastian Cuesta Hoyos", "Notas científicas."],
  },
} as const;

export function pageMetadata(path: keyof typeof copy.en, lang: SiteLanguage): Metadata {
  const [title, description] = copy[lang][path];
  const canonical = localizedHref(path, lang);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical,
      languages: { en: path, es: localizedHref(path, "es"), "x-default": path },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: "Sebastian Cuesta Hoyos",
      locale: lang === "es" ? "es_ES" : "en_GB",
      alternateLocale: lang === "es" ? ["en_GB"] : ["es_ES"],
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: "Sebastian Cuesta Hoyos" },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    ...(path === "/notes" || process.env.VERCEL_ENV === "preview"
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}
