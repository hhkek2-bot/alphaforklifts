import React from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { liveRentalRatesSnapshot, rentalBenefits, rentalCategories } from "@/data/rental";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Forklift Rental Singapore | Diesel, Electric & Reach Trucks",
  description:
    "Rent diesel & electric forklifts (1.5T–25T), reach trucks, double deep / pantograph trucks, stackers & scissor lifts in Singapore. Short & long-term.",
  path: "/rental/",
});

export default function RentalPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Rental Fleet", path: "/rental/" },
  ]);
  const waRentalHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to enquire about forklift rental in Singapore."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#D6E0E8] bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Rental Fleet" }]} />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
                Forklift &amp; Material Handling Rental in Singapore
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#374151]">
                Alpha Forklifts rents diesel forklifts (up to 25 tons), electric forklifts (up to 25 tons), stand-on and sit-on reach trucks, double deep / pantograph reach trucks, electric stackers, and scissor lifts (up to 16m) for 3PL logistics hubs, warehouses, and industrial sites across Singapore.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={waRentalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#DF9C28] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#C68618]"
                >
                  WhatsApp Rental Desk (+65 8683 7138)
                </a>
                <a
                  href={siteConfig.webstore.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#01456A] bg-white px-5 py-3 text-sm font-bold text-[#01456A] hover:bg-[#01456A] hover:text-white"
                >
                  <span>Browse Live Rental Store</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[#D6E0E8] bg-white">
                <Image
                  src={mediaAssets.rentalFleetRow.src}
                  alt={mediaAssets.rentalFleetRow.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-10 px-4 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Rental Equipment Range
            </h2>
            <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
              Heavy Toyota, HELI, AntOn by Jungheinrich, Mitsubishi, Komatsu, Nissan, and aerial platform units maintained for reliable multi-shift warehouse and yard use.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {rentalCategories.map((cat) => {
              const media = mediaAssets[cat.imageKey];
              return (
                <article
                  key={cat.id}
                  id={cat.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#D6E0E8] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F7F9]">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 600px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-3 p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                        <span className="text-[#2F6B48]">{cat.capacityRange}</span>
                        <span className="text-[#01456A]">{cat.environment}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#111418]">
                        {cat.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#374151]">
                        {cat.summary}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-sm text-[#374151]">
                        {cat.specs.map((spec) => (
                          <li key={spec} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6B48]"
                              aria-hidden="true"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D6E0E8] bg-[#F4F7F9] px-6 py-3.5 text-xs font-bold">
                    <a
                      href={buildWhatsAppUrl(
                        siteConfig.contacts.primaryWhatsappDigits,
                        `Hi Alpha Forklifts, I would like to rent a ${cat.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#01456A] hover:underline"
                    >
                      WhatsApp to Book →
                    </a>
                    <a
                      href={cat.storeCategoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2F6B48] hover:underline"
                    >
                      <span>View Units in Online Store</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Store Sample Rates Table */}
      <section className="border-t border-[#D6E0E8] bg-[#F4F7F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
                Sample Fleet Rates (Online Store)
              </h2>
              <p className="text-sm text-[#374151]">
                Selected listings currently published on{" "}
                <a
                  href={siteConfig.webstore.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#01456A] underline"
                >
                  onstore.alphaforklifts.com
                </a>
                . Custom 3PL multi-unit and long-term lease pricing available on request.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#D6E0E8] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#01456A] text-xs font-bold uppercase tracking-wider text-white">
                <tr>
                  <th className="px-5 py-3.5">Equipment Model</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Daily</th>
                  <th className="px-5 py-3.5">Weekly</th>
                  <th className="px-5 py-3.5">Monthly</th>
                  <th className="px-5 py-3.5">Store Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6E0E8] text-[#111418]">
                {liveRentalRatesSnapshot.map((row) => (
                  <tr key={row.model} className="hover:bg-[#F4F7F9]">
                    <td className="px-5 py-3.5 font-semibold">{row.model}</td>
                    <td className="px-5 py-3.5 text-[#525D6B]">{row.category}</td>
                    <td className="px-5 py-3.5 tabular-nums">{row.dailySgd}</td>
                    <td className="px-5 py-3.5 tabular-nums">{row.weeklySgd}</td>
                    <td className="px-5 py-3.5 font-bold text-[#01456A] tabular-nums">
                      {row.monthlySgd}
                    </td>
                    <td className="px-5 py-3.5">
                      <a
                        href={row.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#2F6B48] hover:underline"
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 pt-4 md:grid-cols-3">
            {rentalBenefits.map((b) => (
              <div
                key={b.title}
                className="rounded-xl border border-[#D6E0E8] bg-white p-5"
              >
                <h3 className="font-display text-lg font-bold text-[#01456A]">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
