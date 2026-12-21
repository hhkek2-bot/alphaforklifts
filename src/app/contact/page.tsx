import React from "react";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Contact Yishun Office & WhatsApp Desk",
  description:
    "Contact Alpha Forklifts Pte. Ltd. at 7 Yishun Industrial Street 1 #01-34, Singapore 768162. WhatsApp +65 8683 7138 or call +65 6909 8371.",
  path: "/contact/",
});

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ]);

  const waHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to request a quote for forklift rental / purchase / servicing."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#D6E0E8] bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact" }]} />
          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
              Contact Alpha Forklifts Pte. Ltd.
            </h1>
            <p className="text-base leading-relaxed text-[#374151]">
              Reach our Singapore sales, rental, and workshop support team directly by WhatsApp, phone, email, or via our live online store.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-[#D6E0E8] bg-[#F4F7F9] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#01456A]" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h2 className="font-display text-xl font-bold text-[#111418]">
                    Office &amp; Workshop Address
                  </h2>
                  <p className="text-sm leading-relaxed text-[#374151]">
                    {siteConfig.legalName}
                    <br />
                    {siteConfig.address.full}
                  </p>
                  <a
                    href={siteConfig.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-sm font-bold text-[#01456A] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-[#D6E0E8] bg-white p-6">
                <div className="flex items-center gap-2 text-[#01456A]">
                  <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#111418]">
                    Office &amp; Mobile Lines
                  </h2>
                </div>
                <div className="mt-3 space-y-2 text-sm text-[#374151] tabular-nums">
                  <p className="font-semibold text-[#111418]">Office:</p>
                  {siteConfig.contacts.officePhones.map((p) => (
                    <p key={p.display}>
                      <a href={p.href} className="hover:text-[#01456A] hover:underline">
                        {p.display}
                      </a>
                    </p>
                  ))}
                  <p className="pt-2 font-semibold text-[#111418]">Mobile:</p>
                  {siteConfig.contacts.mobilePhones.map((m) => (
                    <p key={m.display}>
                      <a href={m.href} className="hover:text-[#01456A] hover:underline">
                        {m.display}
                      </a>
                      {m.hasWhatsapp ? " (WhatsApp)" : ""}
                    </p>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#D6E0E8] bg-white p-6">
                <div className="flex items-center gap-2 text-[#01456A]">
                  <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#111418]">
                    Operating Hours &amp; Email
                  </h2>
                </div>
                <div className="mt-3 space-y-1.5 text-sm text-[#374151]">
                  <p>{siteConfig.hours.weekdays}</p>
                  <p>{siteConfig.hours.saturday}</p>
                  <p>{siteConfig.hours.closed}</p>
                  <div className="pt-3">
                    <p className="font-semibold text-[#111418]">Email:</p>
                    <a
                      href={siteConfig.contacts.emailHref}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#01456A] hover:underline"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{siteConfig.contacts.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[#D6E0E8] bg-[#012A42] p-7 text-white">
              <h2 className="font-display text-2xl font-bold uppercase">
                Fastest Way to Get a Quote
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                Share your load weight (kg/ton), racking lift height, indoor or outdoor floor type, and rental duration or purchase preference.
              </p>
              <div className="mt-6 space-y-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-[#DF9C28] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C68618]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Continue in WhatsApp (+65 8683 7138)</span>
                </a>
                <a
                  href={siteConfig.contacts.emailHref}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Client ({siteConfig.contacts.email})</span>
                </a>
                <a
                  href={siteConfig.webstore.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-[#2F6B48] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245338]"
                >
                  <span>Browse Online Rental &amp; Buy Store</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
