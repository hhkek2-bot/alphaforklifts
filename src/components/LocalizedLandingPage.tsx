import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { translations } from "@/data/translations";

export function LocalizedLandingPage({ lang }: { lang: "ms" | "zh" }) {
  const t = translations[lang];
  const waHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to enquire about forklift rental / purchase in Singapore."
  );

  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden bg-[#012A42] text-white">
        <Image
          src={mediaAssets.heroYard.src}
          alt={mediaAssets.heroYard.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#012A42]/95 via-[#01456A]/85 to-[#012A42]/30"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[460px] max-w-[1280px] items-center px-4 py-14 sm:px-6">
          <div className="max-w-2xl space-y-5">
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              {t.heroDesc}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#DF9C28] px-6 py-3 text-sm font-bold text-[#111418] transition-colors hover:bg-[#C68618]"
              >
                {t.heroCtaWa}
              </a>
              <a
                href={siteConfig.webstore.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>{t.heroCtaStore}</span>
                <ArrowRight className="h-4 w-4 text-[#DF9C28]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {t.coreSections.map((sec) => (
              <div
                key={sec.title}
                className="flex flex-col justify-between rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-6"
              >
                <div className="space-y-3">
                  <h2 className="font-display text-2xl font-bold text-[#01456A]">
                    {sec.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#374151]">
                    {sec.body}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={sec.href}
                    className="inline-flex items-center text-sm font-bold text-[#01456A] hover:underline"
                  >
                    {sec.linkLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
