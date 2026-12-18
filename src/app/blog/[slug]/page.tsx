import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles } from "@/data/faqs";
import { mediaAssets } from "@/data/media";
import { SITE_URL, buildWhatsAppUrl, siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {};
  const media = mediaAssets[article.imageKey];
  return buildPageMetadata({
    title: article.title,
    description: article.metaDescription,
    path: `/blog/${article.slug}/`,
    imagePath: media.src,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const media = mediaAssets[article.imageKey];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog/" },
    { name: article.title, path: `/blog/${article.slug}/` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    image: `${SITE_URL}${media.src}`,
    author: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${siteConfig.logoPath}`,
      },
    },
  };

  const waHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    `Hi Alpha Forklifts, I read "${article.title}" and would like a forklift recommendation.`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Guides", path: "/blog/" },
              { name: article.title },
            ]}
          />

          <p className="text-xs font-bold uppercase tracking-wider text-[#2F6B48]">
            {article.category} · {article.readTime} · Updated {article.publishedAt}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            {article.title}
          </h1>

          <div className="mt-6 rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#01456A]">
              Quick Answer
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#111418] sm:text-base">
              {article.directAnswer}
            </p>
          </div>

          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-xl border border-[#D6E0E8] bg-[#F4F7F9]">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {article.table && (
            <div className="mt-8 overflow-x-auto rounded-xl border border-[#D6E0E8]">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="bg-[#01456A] text-xs font-bold uppercase tracking-wider text-white">
                  <tr>
                    {article.table.headers.map((h) => (
                      <th key={h} className="px-4 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E0E8] bg-white text-[#111418]">
                  {article.table.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-4 py-3 ${ci === 0 ? "font-semibold" : "text-[#374151]"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-8 space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#01456A]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-[#374151]">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5 text-base text-[#374151]">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#111418]">
                Need a Forklift Recommendation for Your Warehouse?
              </h2>
              <p className="mt-1 text-sm text-[#374151]">
                WhatsApp {siteConfig.contacts.primaryWhatsappDisplay} or browse live units on {siteConfig.webstore.storeUrl}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#DF9C28] px-5 py-2.5 text-sm font-bold text-[#111418] hover:bg-[#C68618]"
              >
                WhatsApp Alpha Forklifts
              </a>
              <Link
                href="/blog/"
                className="inline-flex min-h-[44px] items-center justify-center rounded border border-[#D6E0E8] bg-white px-4 py-2.5 text-sm font-semibold text-[#01456A] hover:border-[#01456A]"
              >
                All Guides
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
