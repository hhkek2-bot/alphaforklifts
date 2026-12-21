import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import type { SalesUnitCard } from "@/data/sales";

export function SalesCard({
  unit,
  variant = "compact",
}: {
  unit: SalesUnitCard;
  variant?: "compact" | "detailed";
}) {
  const media = mediaAssets[unit.imageKey];
  const waQuoteHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    `Hi Alpha Forklifts, please send quotation and availability for ${unit.title}.`
  );

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#D6E0E8] bg-white">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#F4F7F9]">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Top Meta Row: fixed height across all cards */}
        <div className="flex min-h-[24px] items-center justify-between gap-2">
          <span className="truncate text-[11px] font-bold uppercase tracking-[0.06em] text-[#01456A]">
            {unit.brand}
          </span>
          <span className="shrink-0 rounded bg-[#F4F7F9] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#374151]">
            {unit.condition}
          </span>
        </div>

        {/* Title: consistent 2-line min-height so specs always align horizontally */}
        <h3 className="mt-2.5 min-h-[52px] font-display text-xl font-bold leading-[1.25] text-[#111418]">
          {unit.title}
        </h3>

        {/* Structured 2-column Spec Grid */}
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#E6ECF2] pt-3 text-xs">
          <div>
            <dt className="font-medium text-[#525D6B]">Capacity</dt>
            <dd className="mt-0.5 font-semibold text-[#111418] tabular-nums">
              {unit.capacity}
            </dd>
          </div>
          <div>
            <dt className="font-medium text-[#525D6B]">Lift Height</dt>
            <dd className="mt-0.5 font-semibold text-[#111418] tabular-nums">
              {unit.liftHeight}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="sr-only">Powertrain</dt>
            <dd className="truncate text-[#525D6B]">
              {unit.powertrain}
              {unit.modelsLine && variant === "compact" ? ` · ${unit.modelsLine}` : ""}
            </dd>
          </div>
        </dl>

        {variant === "detailed" && unit.modelsLine && (
          <p className="mt-2 rounded bg-[#F4F7F9] px-2.5 py-1.5 text-xs font-medium text-[#374151] tabular-nums">
            Models: {unit.modelsLine}
          </p>
        )}

        {variant === "detailed" && (
          <ul className="mt-4 space-y-1.5 text-sm text-[#374151]">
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
        )}

        {/* Pinned Price Band: always aligned right above footer */}
        <div className="mt-auto pt-4">
          <div className="border-t border-[#E6ECF2] pt-3">
            {unit.priceNew && unit.priceUsed ? (
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm tabular-nums">
                <span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#525D6B]">
                    New:{" "}
                  </span>
                  <span className="font-display font-bold text-[#01456A]">
                    {unit.priceNew}
                  </span>
                </span>
                <span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#525D6B]">
                    Used:{" "}
                  </span>
                  <span className="font-display font-bold text-[#01456A]">
                    {unit.priceUsed}
                  </span>
                </span>
              </div>
            ) : (
              <p className="font-display text-lg font-extrabold text-[#01456A] tabular-nums">
                {unit.priceSingle}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#D6E0E8] bg-[#F4F7F9] px-5 py-3 text-xs font-bold sm:px-6">
        {variant === "compact" ? (
          <Link href="/sales/" className="text-[#01456A] hover:underline">
            Full Specs →
          </Link>
        ) : (
          <a
            href={unit.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#01456A] hover:underline"
          >
            View Store Stock →
          </a>
        )}
        <a
          href={waQuoteHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2F6B48] hover:underline"
        >
          WhatsApp Quote →
        </a>
      </div>
    </article>
  );
}
