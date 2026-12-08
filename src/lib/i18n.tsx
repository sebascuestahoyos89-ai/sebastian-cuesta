"use client";

import { createContext, useContext, type ReactNode } from "react";
import { en, type Content, type Lang } from "@/content/site";
import { es } from "@/content/site.es";
import { localizedHref } from "./routing";

const bundles: Record<Lang, Content> = { en, es };

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  content: Content;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang: lang,
}: {
  children: ReactNode;
  initialLang: Lang;
}) {
  const setLang = (l: Lang) => {
    // The URL is authoritative on server and client; preserve filters and the current anchor.
    window.location.assign(
      localizedHref(window.location.pathname + window.location.search + window.location.hash, l),
    );
  };

  const toggle = () => setLang(lang === "en" ? "es" : "en");

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, content: bundles[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

export function useContent(): Content {
  return useLang().content;
}
