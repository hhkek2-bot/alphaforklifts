import React from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, RefreshCw } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { featuredSalesUnits, tradeInHighlights } from "@/data/sales";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "New & Used Forklift Sales Singapore | Toyota, HELI & AntOn",
  description:
    "Buy new HELI & AntOn by Jungheinrich lithium-ion forklifts or workshop-refurbished Toyota diesel, electric & reach trucks in Singapore. Trade-ins welcome.",
  path: "/sales/",
});

export default function SalesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Sales & Trade-In", path: "/sales/" },
  ]);

  const waSalesHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to enquire about buying a new or refurbished forklift / trade-in."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#D6E0E8] bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Sales & Trade-In" }]} />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
                New &amp; Used Forklift Sales + Trade-In
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#374151]">
                Alpha Forklifts supplies new <strong className="text-[#111418]">AntOn by Jungheinrich</strong> and <strong className="text-[#111418]">HELI</strong> lithium-ion and diesel forklifts alongside our own workshop-refurbished <strong className="text-[#111418]">Toyota</strong> fleet. Trade in your used forklift when upgrading.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={waSalesHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#DF9C28] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#C68618]"
                >
                  WhatsApp Sales (+65 8683 7138)
                </a>
                <a
                  href={siteConfig.webstore.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#01456A] bg-white px-5 py-3 text-sm font-bold text-[#01456A] hover:bg-[#01456A] hover:text-white"
                >
                  <span>Browse Buy Inventory</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#D6E0E8] bg-white">
                <Image
                  src={mediaAssets.approvedTrucks.src}
                  alt={mediaAssets.approvedTrucks.alt}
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

      {/* Core Sales Lineup */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-10 px-4 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Featured Models: AntOn by Jungheinrich, HELI &amp; Toyota
            </h2>
            <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
              New lithium-ion warehouse solutions and inspected pre-owned units available for direct purchase or rent-to-try.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSalesUnits.map((unit) => {
              const media = mediaAssets[unit.imageKey];
              return (
                <article
                  key={unit.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#D6E0E8] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F7F9]">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-3 p-6">
                      <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                        <span className="text-[#01456A]">{unit.brand}</span>
                        <span className="rounded bg-[#F4F7F9] px-2 py-0.5 text-[#374151]">
                          {unit.condition}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#111418]">
                        {unit.title}
                      </h3>
                      <p className="text-sm font-medium text-[#525D6B] tabular-nums">
                        Capacity: {unit.capacity} · Lift: {unit.mastOrLift}
                      </p>
                      <p className="font-display text-lg font-extrabold text-[#01456A] tabular-nums">
                        {unit.priceDisplay}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-sm text-[#374151]">
                        {unit.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6B48]"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#D6E0E8] bg-[#F4F7F9] px-6 py-3.5 text-xs font-bold">
                    <a
                      href={buildWhatsAppUrl(
                        siteConfig.contacts.primaryWhatsappDigits,
                        `Hi Alpha Forklifts, please send quotation and availability for ${unit.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#01456A] hover:underline"
                    >
                      WhatsApp for Quote →
                    </a>
                    <a
                      href={unit.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2F6B48] hover:underline"
                    >
                      <span>Store Stock</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trade-In & Approved Trucks */}
      <section className="border-t border-[#D6E0E8] bg-[#F4F7F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-8 px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#01456A]">
            <RefreshCw className="h-4 w-4 text-[#2F6B48]" aria-hidden="true" />
            <span>Fleet Upgrades &amp; Trade-In</span>
          </div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
            Trade-In &amp; Approved Refurbished Programme
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {tradeInHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#D6E0E8] bg-white p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#01456A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
