import type { MetadataRoute } from "next";
import { IS_PREVIEW_NOINDEX, SITE_URL } from "@/data/site";
import { blogArticles } from "@/data/faqs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_PREVIEW_NOINDEX) {
    return [];
  }

  const now = new Date();
  const staticRoutes = [
    "/",
    "/rental/",
    "/sales/",
    "/services/",
    "/about/",
    "/blog/",
    "/contact/",
    "/privacy/",
    "/ms/",
    "/zh/",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority:
      route === "/"
        ? 1.0
        : route === "/rental/" || route === "/sales/"
          ? 0.9
          : 0.8,
  }));

  blogArticles.forEach((article) => {
    entries.push({
      url: `${SITE_URL}/blog/${article.slug}/`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  return entries;
}
