import React from "react";
import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

export function MobileStickyBar() {
  const waHref = buildWhatsAppUrl(
    siteConfig.contacts.primaryWhatsappDigits,
    "Hi Alpha Forklifts, I would like to enquire about forklift rental / purchase."
  );

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D6E0E8] bg-white/95 backdrop-blur sm:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-3 divide-x divide-[#D6E0E8]">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] items-center justify-center gap-1.5 bg-[#DF9C28] px-2 text-xs font-bold text-[#111418]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.contacts.officePhones[0].href}
          className="flex min-h-[52px] items-center justify-center gap-1.5 px-2 text-xs font-bold text-[#01456A]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Office</span>
        </a>
        <a
          href={siteConfig.webstore.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] items-center justify-center gap-1.5 px-2 text-xs font-bold text-[#01456A]"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Store</span>
        </a>
      </div>
    </div>
  );
}
