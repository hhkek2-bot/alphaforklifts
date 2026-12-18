"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { translations } from "@/data/translations";

export function Header() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeLang =
    pathname === "/ms" || pathname.startsWith("/ms/")
      ? "ms"
      : pathname === "/zh" || pathname.startsWith("/zh/")
        ? "zh"
        : "en";

  const navItems =
    activeLang === "ms"
      ? translations.ms.nav
      : activeLang === "zh"
        ? translations.zh.nav
        : siteConfig.navigation;

  const homeHref =
    activeLang === "ms" ? "/ms/" : activeLang === "zh" ? "/zh/" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6E0E8] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href={homeHref}
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01456A]"
        >
          <Image
            src={siteConfig.logoPath}
            alt="Alpha Forklifts Pte. Ltd. logo"
            width={220}
            height={81}
            priority
            className="h-9 w-auto shrink-0 object-contain sm:h-10"
          />
          <span className="sr-only">{siteConfig.legalName}</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#01456A] underline decoration-[#DF9C28] decoration-2 underline-offset-8"
                    : "text-[#374151] hover:text-[#01456A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Single Header Action */}
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.webstore.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-[#3F7652] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#2F5B3E] sm:inline-flex"
          >
            <span>{siteConfig.webstore.storeLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9C28]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-1.5 text-[#111418] xl:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D6E0E8] bg-white px-4 py-4 xl:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#111418] hover:text-[#01456A]"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3">
              <a
                href={siteConfig.webstore.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded bg-[#01456A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
              >
                <span>{siteConfig.webstore.storeLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9C28]" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
