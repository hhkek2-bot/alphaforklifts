import React from "react";
import { translations } from "@/data/translations";
import { buildPageMetadata } from "@/lib/seo";
import { LocalizedLandingPage } from "@/components/LocalizedLandingPage";

export const metadata = buildPageMetadata({
  title: translations.zh.metaTitle,
  description: translations.zh.metaDescription,
  path: "/zh/",
  locale: "zh_SG",
  absoluteTitle: true,
  hreflangHome: true,
});

export default function ChineseHomePage() {
  return <LocalizedLandingPage lang="zh" />;
}
