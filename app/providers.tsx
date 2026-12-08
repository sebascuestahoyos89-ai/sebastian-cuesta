"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "@/lib/i18n";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import type { SiteLanguage } from "@/lib/routing";

export function Providers({ children, lang }: { children: ReactNode; lang: SiteLanguage }) {
  return (
    <LanguageProvider initialLang={lang}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
