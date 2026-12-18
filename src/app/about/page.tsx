import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "About Our Singapore Forklift Fleet & Workshop",
  description:
    "bizSAFE Level 3 material handling supplier in Yishun, Singapore providing forklift rental fleets, new & refurbished sales, maintenance & racking solutions.",
  path: "/about/",
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ]);

  const waHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to discuss forklift rental or fleet supply for our warehouse."
  );

  const pillars = [
    {
      title: "Expertise You Can Trust",
      text: "Experienced forklift technicians supporting preventive maintenance, electrical diagnostics, engine overhauls, and 4-stage reconditioning across diesel and electric trucks.",
    },
    {
      title: "Quality-Assured Used Fleet",
      text: "Refurbished Approved Trucks undergo systematic disassembly, repair, load inspection, and painting so buyers and rental customers get consistent reliability.",
    },
    {
      title: "Core Brands & Multi-Brand Coverage",
      text: "Deep Toyota rental & used inventory alongside new HELI diesel/lithium-ion forklifts and AntOn by Jungheinrich electric material handling equipment.",
    },
    {
      title: "Responsive 3PL & Industrial Support",
      text: "Sized for 3PL logistics centres, warehouses, manufacturing plants, and construction sites requiring dependable uptime across Singapore.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#D6E0E8] bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About" }]} />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
                About Alpha Forklifts Pte. Ltd.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#374151]">
                {siteConfig.aboutSummary}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#DF9C28] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#C68618]"
                >
                  WhatsApp Our Team (+65 8683 7138)
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[44px] items-center rounded border border-[#01456A] bg-white px-5 py-3 text-sm font-bold text-[#01456A] hover:bg-[#01456A] hover:text-white"
                >
                  Visit Yishun Office
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#D6E0E8] bg-white">
                <Image
                  src={mediaAssets.heroYard.src}
                  alt={mediaAssets.heroYard.alt}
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

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-6"
              >
                <div className="flex items-center gap-2 text-[#01456A]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2F6B48]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-[#111418]">
                    {p.title}
                  </h2>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                  {p.text}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#D6E0E8] bg-white p-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F6B48]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Workplace Safety Certification</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#01456A]">
                bizSAFE Level 3 Certified Operations
              </h2>
              <p className="max-w-2xl text-sm text-[#374151]">
                Based at {siteConfig.address.full}, Alpha Forklifts maintains bizSAFE Level 3 workplace safety compliance across equipment delivery, warehouse servicing, and workshop reconditioning.
              </p>
            </div>
            <Image
              src={siteConfig.bizSafeBadgePath}
              alt="bizSAFE Level 3"
              width={140}
              height={64}
              className="h-14 w-auto shrink-0 object-contain"
            />
          </div>
        </div>
      </section>
    </>
  );
}
