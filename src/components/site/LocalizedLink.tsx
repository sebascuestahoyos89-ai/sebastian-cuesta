"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/lib/i18n";
import { localizedHref } from "@/lib/routing";
export default function LocalizedLink(props: ComponentProps<typeof NextLink>) {
 const { lang } = useLang();
 const href = typeof props.href === "string" ? localizedHref(props.href, lang) : props.href;
 return <NextLink {...props} href={href} />;
}
