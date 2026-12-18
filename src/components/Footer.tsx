import React from "react";
import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

export function Footer() {
  const waHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to enquire about forklift rental / purchase / servicing."
  );

  return (
    <footer className="border-t border-[#D6E0E8] bg-[#012A42] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & About */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 rounded bg-white px-2.5 py-1.5">
              <Image
                src={siteConfig.logoPath}
                alt="Alpha Forklifts Pte. Ltd."
                width={176}
                height={65}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#DF9C28]">
              {siteConfig.legalName}
            </p>
            <p className="text-xs leading-relaxed text-[#CBD5E1]">
              {siteConfig.aboutSummary}
            </p>
            <div className="inline-flex items-center rounded bg-white px-2.5 py-1.5">
              <Image
                src={siteConfig.bizSafeBadgePath}
                alt="bizSAFE Level 3 Certified"
                width={104}
                height={48}
                loading="eager"
                className="h-7 w-auto object-contain"
              />
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94B0C2]">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.solutions.map((link) => (
                <li key={link.href}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#DF9C28] transition-colors hover:underline"
                    >
                      {link.label} →
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[#E2E8F0] transition-colors hover:text-[#DF9C28]"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.webstore.aiAgentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E2E8F0] transition-colors hover:text-[#DF9C28]"
                >
                  AI Forklift Assistant →
                </a>
              </li>
            </ul>

            <h3 className="mt-7 text-xs font-semibold uppercase tracking-wider text-[#94B0C2]">
              Company
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {siteConfig.footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E2E8F0] transition-colors hover:text-[#DF9C28]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Singapore Yard & Hours */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94B0C2]">
              Singapore Office &amp; Yard
            </h3>
            <div className="space-y-3 text-xs leading-relaxed text-[#CBD5E1]">
              <div>
                <p className="font-semibold text-white">Yishun Industrial Street 1</p>
                <p className="mt-1">{siteConfig.address.full}</p>
                <a
                  href={siteConfig.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block font-semibold text-[#DF9C28] hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
              <div className="border-t border-white/10 pt-3">
                <p className="font-semibold text-white">Operating Hours</p>
                <p className="mt-1">{siteConfig.hours.weekdays}</p>
                <p>{siteConfig.hours.saturday}</p>
                <p>{siteConfig.hours.closed}</p>
              </div>
            </div>
          </div>

          {/* Direct Contacts */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94B0C2]">
              Direct Contacts
            </h3>
            <div className="space-y-3 text-xs text-[#CBD5E1]">
              <div>
                <p className="font-semibold text-white">WhatsApp Desk</p>
                <p className="mt-1 tabular-nums">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#DF9C28] hover:underline"
                  >
                    {siteConfig.contacts.primaryWhatsappDisplay} (WhatsApp)
                  </a>
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Office Lines</p>
                <p className="mt-1 space-y-1 tabular-nums">
                  {siteConfig.contacts.officePhones.map((p) => (
                    <span key={p.display} className="block">
                      <a href={p.href} className="hover:text-white">
                        {p.display}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Mobile Lines</p>
                <p className="mt-1 tabular-nums">
                  {siteConfig.contacts.mobilePhones.map((m, idx) => (
                    <React.Fragment key={m.display}>
                      {idx > 0 && " · "}
                      <a href={m.href} className="hover:text-white">
                        {m.display}
                      </a>
                    </React.Fragment>
                  ))}
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Email</p>
                <p className="mt-1">
                  <a
                    href={siteConfig.contacts.emailHref}
                    className="hover:text-[#DF9C28]"
                  >
                    {siteConfig.contacts.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#94B0C2] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <div aria-label="Language options" className="flex flex-wrap items-center gap-3 text-[#CBD5E1]">
            <Link href="/" className="transition-colors hover:text-[#DF9C28]">
              English
            </Link>
            <span className="text-[#4A6B80]">·</span>
            <Link href="/ms/" className="transition-colors hover:text-[#DF9C28]">
              Bahasa Malaysia
            </Link>
            <span className="text-[#4A6B80]">·</span>
            <Link href="/zh/" className="transition-colors hover:text-[#DF9C28]">
              中文
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
