import React from "react";
import Link from "next/link";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

export default function NotFoundPage() {
  const waHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I am looking for forklift rental / sales information."
  );

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-2xl space-y-5 px-4 text-center sm:px-6">
        <h1 className="font-display text-4xl font-extrabold uppercase text-[#111418]">
          Page Not Found
        </h1>
        <p className="text-base text-[#374151]">
          The page you requested may have moved. Browse our rental fleet, sales inventory, or message our Singapore team directly on WhatsApp.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded bg-[#01456A] px-6 py-3 text-sm font-bold text-white hover:bg-[#012A42]"
          >
            Back to Homepage
          </Link>
          <Link
            href="/rental/"
            className="inline-flex min-h-[44px] items-center rounded border border-[#D6E0E8] px-5 py-3 text-sm font-bold text-[#01456A] hover:border-[#01456A]"
          >
            Rental Fleet
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded bg-[#DF9C28] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C68618]"
          >
            WhatsApp +65 8683 7138
          </a>
        </div>
      </div>
    </section>
  );
}
