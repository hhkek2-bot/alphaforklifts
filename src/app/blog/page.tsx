import React from "react";
import Image from "next/image";
import Link from "next/link";
import { blogArticles } from "@/data/faqs";
import { mediaAssets } from "@/data/media";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Forklift Buyer & Warehouse Guides Singapore",
  description:
    "Practical Singapore forklift guides: diesel vs lithium-ion electric, rental vs buying used trucks, reach truck aisle fitment & preventive servicing.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#D6E0E8] bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides" }]} />
          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              Practical Forklift &amp; Warehouse Guides
            </h1>
            <p className="text-base leading-relaxed text-[#374151]">
              Straightforward fitment, fleet selection, and preventive maintenance references for Singapore warehouse managers, 3PL operators, and industrial buyers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-4 sm:grid-cols-2 sm:px-6">
          {blogArticles.map((article) => {
            const media = mediaAssets[article.imageKey];
            return (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}/`}
                className="group overflow-hidden rounded-xl border border-[#D6E0E8] bg-white transition-colors hover:border-[#01456A]"
              >
                <div className="relative aspect-[16/10] bg-[#F4F7F9]">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-2.5 p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2F6B48]">
                    {article.category} · {article.readTime}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#111418] group-hover:text-[#01456A]">
                    {article.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#374151]">
                    {article.metaDescription}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
