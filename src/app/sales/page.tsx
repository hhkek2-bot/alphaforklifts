import React from "react";
import Image from "next/image";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { featuredSalesUnits, tradeInHighlights } from "@/data/sales";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SalesCard } from "@/components/SalesCard";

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
            {featuredSalesUnits.map((unit) => (
              <SalesCard key={unit.id} unit={unit} variant="detailed" />
            ))}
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
