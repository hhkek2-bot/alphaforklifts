import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { rentalBenefits, rentalCategories } from "@/data/rental";
import { featuredSalesUnits } from "@/data/sales";
import { servicePillars } from "@/data/services";
import { blogArticles, homeFaqs } from "@/data/faqs";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildPageMetadata({
  title: "Alpha Forklifts Singapore | Forklift Rental, Sales & Servicing",
  description:
    "Forklift rental in Singapore for 3PLs & warehouses, plus new & used Toyota, HELI & AntOn by Jungheinrich forklift sales, trade-ins, repairs & parts.",
  path: "/",
  absoluteTitle: true,
  hreflangHome: true,
});

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(homeFaqs);
  const heroWaHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to enquire about forklift rental / sales in Singapore."
  );

  const highlightSales = [
    featuredSalesUnits[0], // AntOn PTL 1.5
    featuredSalesUnits[4], // HELI G Series Diesel
    featuredSalesUnits[6], // Toyota 8FBN25
    featuredSalesUnits[2], // AntOn CBH 2.0
    featuredSalesUnits[5], // HELI Li-Ion
    featuredSalesUnits[7], // Toyota 8FD25/8FD30
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[500px] overflow-hidden bg-[#013958] text-white lg:min-h-[560px]">
        <Image
          src={mediaAssets.heroYard.src}
          alt={mediaAssets.heroYard.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#01324D]/92 via-[#01456A]/78 to-[#01456A]/18"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[500px] max-w-[1280px] items-center px-4 py-14 sm:px-6 lg:min-h-[560px]">
          <div className="max-w-2xl space-y-5">
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Forklift Rental, Sales &amp; Fleet Support in Singapore
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Trusted rental fleets for 3PL logistics hubs and warehouses, paired with new{" "}
              <strong className="text-white">HELI</strong> and{" "}
              <strong className="text-white">AntOn by Jungheinrich</strong> forklifts, refurbished{" "}
              <strong className="text-white">Toyota</strong> units, trade-ins, and bizSAFE Level 3 maintenance.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={heroWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#DF9C28] px-7 py-3.5 text-base font-bold text-[#111418] transition-colors hover:bg-[#C68618]"
              >
                WhatsApp +65 8683 7138
              </a>
              <a
                href={siteConfig.webstore.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/40 bg-[#012A42]/60 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#01456A]"
              >
                <span>Browse Online Store</span>
                <ArrowUpRight className="h-4 w-4 text-[#DF9C28]" aria-hidden="true" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-semibold text-[#CBD5E1] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#DF9C28]" aria-hidden="true" />
                bizSAFE Level 3 Certified
              </span>
              <span className="tabular-nums">Office: {siteConfig.contacts.primaryOfficeDisplay}</span>
              <span>Yishun Industrial St 1, Singapore</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillar 1: Rental Fleet */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Forklift &amp; Warehouse Rental Fleet
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                Short-term surge units and multi-unit long-term contracts for Singapore 3PLs, distribution centres, factories, and construction yards.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-4">
              <Link
                href="/rental/"
                className="text-sm font-bold text-[#01456A] hover:underline"
              >
                View Full Rental Fleet →
              </Link>
              <a
                href={siteConfig.webstore.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#2F6B48] hover:underline"
              >
                <span>Live Store Rates</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {rentalCategories.map((cat) => {
              const media = mediaAssets[cat.imageKey];
              return (
                <div
                  key={cat.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#D6E0E8] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F7F9]">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-2 p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#2F6B48]">
                        {cat.capacityRange}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#111418]">
                        {cat.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#525D6B]">
                        {cat.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#D6E0E8] px-5 py-3 text-xs font-bold">
                    <Link
                      href={`/rental/#${cat.id}`}
                      className="text-[#01456A] hover:underline"
                    >
                      Specs &amp; Details →
                    </Link>
                    <a
                      href={cat.storeCategoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2F6B48] hover:underline"
                    >
                      <span>Check Store</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-6 md:grid-cols-3">
            {rentalBenefits.map((b) => (
              <div key={b.title} className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#01456A]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2F6B48]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#111418]">
                    {b.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#374151]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Pillar 2: New & Used Sales + Trade-In */}
      <section className="border-t border-[#D6E0E8] bg-[#F4F7F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                New &amp; Refurbished Forklift Sales + Trade-In
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                Buy new <strong className="text-[#111418]">AntOn by Jungheinrich</strong> and{" "}
                <strong className="text-[#111418]">HELI</strong> lithium-ion or diesel models, or choose from our workshop-inspected pre-owned{" "}
                <strong className="text-[#111418]">Toyota</strong> fleet. Trade-ins welcome.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-4">
              <Link
                href="/sales/"
                className="text-sm font-bold text-[#01456A] hover:underline"
              >
                Explore All Sales Units →
              </Link>
              <a
                href={siteConfig.webstore.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-[#DF9C28] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111418] hover:bg-[#C68618]"
              >
                <span>Buy Inventory Online</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {highlightSales.map((unit) => {
              const media = mediaAssets[unit.imageKey];
              return (
                <div
                  key={unit.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#D6E0E8] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F7F9]">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-2 p-5">
                      <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                        <span className="text-[#01456A]">{unit.brand}</span>
                        <span className="rounded bg-[#F4F7F9] px-2 py-0.5 text-[#374151]">
                          {unit.condition}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#111418]">
                        {unit.title}
                      </h3>
                      <p className="text-sm text-[#525D6B] tabular-nums">
                        {unit.capacity} · {unit.mastOrLift} · {unit.powertrain}
                      </p>
                      <p className="pt-1 font-display text-lg font-extrabold text-[#01456A] tabular-nums">
                        {unit.priceDisplay}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#D6E0E8] px-5 py-3 text-xs font-bold">
                    <Link href="/sales/" className="text-[#01456A] hover:underline">
                      Full Specs →
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        siteConfig.contacts.primaryWhatsappDigits,
                        `Hi Alpha Forklifts, I would like a quote for ${unit.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2F6B48] hover:underline"
                    >
                      WhatsApp Quote →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Core Brands + Carried Makes */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Three Core Brands Backed by Workshop Expertise
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                Whether your operation needs proven Toyota counterbalance and reach trucks, new HELI heavy diesel and lithium-ion fleets, or preconfigured AntOn by Jungheinrich electric equipment, we align every recommendation to aisle width, load weight, and shift pattern.
              </p>
              <div className="space-y-4 pt-2">
                {siteConfig.coreBrands.map((brand) => (
                  <div
                    key={brand.id}
                    className="rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#01456A]">
                        {brand.name}
                      </h3>
                      <span className="text-xs font-semibold text-[#2F6B48]">
                        {brand.role}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                      {brand.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-5 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#D6E0E8] bg-[#F4F7F9]">
                <Image
                  src={mediaAssets.toyotaLineup.src}
                  alt={mediaAssets.toyotaLineup.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="rounded-xl border border-[#D6E0E8] bg-white p-5">
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-[#111418]">
                  Additional Multi-Brand Fleet &amp; Servicing Support
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525D6B]">
                  {siteConfig.additionalBrands.join(" · ")}
                </p>
              </div>
            </div>
          </div>

          {/* Maintenance, Reconditioning & Racking */}
          <div className="grid items-center gap-10 border-t border-[#D6E0E8] pt-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#D6E0E8] bg-[#F4F7F9]">
                <Image
                  src={mediaAssets.workshopService.src}
                  alt={mediaAssets.workshopService.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="order-1 space-y-5 lg:order-2 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F6B48]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>Yishun Workshop &amp; On-Site Technicians</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Servicing, 4-Stage Reconditioning, Racking &amp; Parts
              </h2>
              <div className="space-y-4">
                {servicePillars.map((sp) => (
                  <div key={sp.id} className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-[#01456A]">
                      {sp.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#374151]">
                      {sp.summary}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-1">
                <Link
                  href="/services/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#01456A] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#012A42]"
                >
                  <span>Explore Maintenance Packages &amp; Parts</span>
                  <ArrowRight className="h-4 w-4 text-[#DF9C28]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer Guides */}
      <section className="border-t border-[#D6E0E8] bg-[#F4F7F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-8 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Practical Forklift &amp; Warehouse Guides
            </h2>
            <Link href="/blog/" className="text-sm font-bold text-[#01456A] hover:underline">
              All Buyer Guides →
            </Link>
          </div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {blogArticles.map((guide) => {
              const media = mediaAssets[guide.imageKey];
              return (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}/`}
                  className="group block space-y-2.5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#D6E0E8] bg-white">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2F6B48]">
                    {guide.category} · {guide.readTime}
                  </p>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#111418] group-hover:text-[#01456A]">
                    {guide.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="border-t border-[#D6E0E8] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Common Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
