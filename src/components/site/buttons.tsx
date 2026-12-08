"use client";
import type { ReactNode } from "react";
import Link from "@/components/site/LocalizedLink";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { localizedHref } from "@/lib/routing";
import type { ContactSource } from "@/lib/analytics";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const variants = {
  primary: "bg-gradient-accent text-primary-foreground shadow-soft hover:-translate-y-0.5",
  outline: "border border-border bg-background text-foreground hover:bg-secondary",
  soft: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
} as const;

type Variant = keyof typeof variants;

export function LinkButton({
  to,
  variant = "primary",
  className,
  children,
  contactSource,
}: {
  to: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  contactSource?: ContactSource;
}) {
  return (
    <Link
      href={to}
      contactSource={contactSource}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </Link>
  );
}

export function AnchorButton({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  // Open external links and downloadable docs (PDF) in a new tab.
  const { lang } = useLang();
  const external = /^https?:\/\//i.test(href) || href.endsWith(".pdf");
  return (
    <a
      href={localizedHref(href, lang)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </a>
  );
}
