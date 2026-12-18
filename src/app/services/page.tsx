import React from "react";
import Image from "next/image";
import { Check, CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { maintenanceMatrix, partsAndAccessories, servicePillars } from "@/data/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Forklift Servicing, Reconditioning & Spare Parts Singapore",
  description:
    "Scheduled forklift maintenance (Monthly to Yearly), 4-stage reconditioning, warehouse racking support, traction batteries, tyres & spare parts in Singapore.",
  path: "/services/",
});

export default function ServicesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services & Parts", path: "/services/" },
  ]);

  const waServiceHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I need forklift servicing / maintenance / spare parts support."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#D6E0E8] bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services & Parts" }]} />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
                Forklift Maintenance, Reconditioning, Racking &amp; Parts
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#374151]">
                Planned preventive maintenance, on-site breakdown repair, 4-stage truck reconditioning, racking layout consultation, and genuine forklift spare parts across Singapore.
              </p>
              <a
                href={waServiceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#DF9C28] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#C68618]"
              >
                WhatsApp Service Desk (+65 8683 7138)
              </a>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#D6E0E8] bg-white">
                <Image
                  src={mediaAssets.workshopService.src}
                  alt={mediaAssets.workshopService.alt}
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

      {/* 3 Service Pillars */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6">
          <div className="grid gap-7 md:grid-cols-3">
            {servicePillars.map((sp) => (
              <div
                key={sp.id}
                className="rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-6"
              >
                <h2 className="font-display text-2xl font-bold text-[#01456A]">
                  {sp.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                  {sp.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#374151]">
                  {sp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6B48]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Maintenance Program Matrix */}
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Maintenance Program Coverage
            </h2>
            <p className="max-w-2xl text-sm text-[#374151]">
              Choose Ad-hoc repairs or scheduled Monthly, Bi-Monthly, Quarterly, and Yearly preventive service plans across single trucks or multi-unit 3PL fleets.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#D6E0E8] bg-white">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#01456A] text-xs font-bold uppercase tracking-wider text-white">
                  <tr>
                    {maintenanceMatrix.headers.map((h) => (
                      <th key={h} className="px-5 py-3.5">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E0E8] text-[#111418]">
                  {maintenanceMatrix.rows.map((r) => (
                    <tr key={r.item} className="hover:bg-[#F4F7F9]">
                      <td className="px-5 py-3.5 font-semibold">{r.item}</td>
                      {r.checks.map((ok, i) => (
                        <td key={i} className="px-5 py-3.5">
                          {ok ? (
                            <Check className="h-4 w-4 text-[#2F6B48]" aria-label="Included" />
                          ) : null}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Spare Parts & Accessories */}
      <section className="border-t border-[#D6E0E8] bg-[#F4F7F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-8 px-4 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Forklift Parts, Batteries &amp; Accessories
            </h2>
            <p className="text-sm text-[#374151] sm:text-base">
              Tyres, batteries, forks, safety add-ons, and engine overhaul components supplied across Singapore.
            </p>
          </div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {partsAndAccessories.map((part) => {
              const media = mediaAssets[part.imageKey];
              return (
                <div
                  key={part.title}
                  className="overflow-hidden rounded-xl border border-[#D6E0E8] bg-white"
                >
                  <div className="relative aspect-[16/10] bg-white">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2 p-5">
                    <h3 className="font-display text-lg font-bold text-[#01456A]">
                      {part.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#374151]">
                      {part.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
