import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import type { RentalCategory } from "@/data/rental";

export function RentalCard({
  cat,
  variant = "compact",
}: {
  cat: RentalCategory;
  variant?: "compact" | "detailed";
}) {
  const media = mediaAssets[cat.imageKey];
  const waBookHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    `Hi Alpha Forklifts, I would like to rent ${cat.title}.`
  );

  return (
    <article
      id={variant === "detailed" ? cat.id : undefined}
      className="flex h-full flex-col overflow-hidden rounded-xl border border-[#D6E0E8] bg-white"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#F4F7F9]">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex min-h-[20px] flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.06em]">
          <span className="text-[#2F6B48] tabular-nums">{cat.capacityRange}</span>
          {variant === "detailed" && (
            <span className="text-[#01456A]">{cat.environment}</span>
          )}
        </div>

        <h3 className="mt-2 min-h-[52px] font-display text-xl font-bold leading-[1.25] text-[#111418]">
          {cat.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#525D6B]">
          {cat.summary}
        </p>

        {variant === "detailed" && (
          <ul className="mt-4 space-y-1.5 text-sm text-[#374151]">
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
        )}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-[#D6E0E8] bg-[#F4F7F9] px-5 py-3 text-xs font-bold sm:px-6">
        {variant === "compact" ? (
          <Link href={`/rental/#${cat.id}`} className="text-[#01456A] hover:underline">
            Specs &amp; Details →
          </Link>
        ) : (
          <a
            href={waBookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#01456A] hover:underline"
          >
            WhatsApp to Book →
          </a>
        )}
        <a
          href={cat.storeCategoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#2F6B48] hover:underline"
        >
          <span>{variant === "compact" ? "Check Store" : "View Units in Store"}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
