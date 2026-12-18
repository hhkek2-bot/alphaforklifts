import React from "react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for alphaforklifts.com covering enquiry routing via WhatsApp, phone, email, and the Antbuildz online webstore.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy Policy" }]} />
          <h1 className="font-display text-3xl font-extrabold uppercase text-[#111418] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
            {siteConfig.legalName} ({siteConfig.address.full}) collects contact details only when you voluntarily contact our team via WhatsApp, telephone, email ({siteConfig.contacts.email}), our embedded AI assistant, or our online store ({siteConfig.webstore.storeUrl}) for forklift rental, sales, maintenance, or spare parts quotations.
          </p>
          <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
            We use basic aggregated web analytics to understand page visits and enquiry actions without selling personal data to third parties. To update or remove your enquiry details, email {siteConfig.contacts.email} or call {siteConfig.contacts.officePhones[0].display}.
          </p>
        </div>
      </section>
    </>
  );
}
