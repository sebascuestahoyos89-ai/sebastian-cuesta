"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/lib/i18n";
import { localizedHref } from "@/lib/routing";
import { trackContactEvent, type ContactSource } from "@/lib/analytics";

export default function LocalizedLink({
  contactSource,
  onClick,
  ...props
}: ComponentProps<typeof NextLink> & { contactSource?: ContactSource }) {
  const { lang } = useLang();
  const href = typeof props.href === "string" ? localizedHref(props.href, lang) : props.href;
  return (
    <NextLink
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && contactSource)
          trackContactEvent({ name: "contact_cta_click", source: contactSource, language: lang });
      }}
    />
  );
}
