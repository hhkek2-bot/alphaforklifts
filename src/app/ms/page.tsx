import React from "react";
import { translations } from "@/data/translations";
import { buildPageMetadata } from "@/lib/seo";
import { LocalizedLandingPage } from "@/components/LocalizedLandingPage";

export const metadata = buildPageMetadata({
  title: translations.ms.metaTitle,
  description: translations.ms.metaDescription,
  path: "/ms/",
  locale: "ms_MY",
  absoluteTitle: true,
  hreflangHome: true,
});

export default function MalayHomePage() {
  return <LocalizedLandingPage lang="ms" />;
}
