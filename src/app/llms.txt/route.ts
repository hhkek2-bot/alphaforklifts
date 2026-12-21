import { NextResponse } from "next/server";
import { SITE_URL, siteConfig } from "@/data/site";
import { rentalCategories } from "@/data/rental";
import { featuredSalesUnits } from "@/data/sales";
import { blogArticles } from "@/data/faqs";

export const dynamic = "force-static";

export async function GET() {
  const lines = [
    `# ${siteConfig.legalName}`,
    "",
    `> ${siteConfig.aboutSummary}`,
    "",
    "## Singapore Office, Contacts & Online Store",
    `- Address: ${siteConfig.address.full}`,
    `- Office: ${siteConfig.contacts.officePhones.map((p) => p.display).join(" / ")}`,
    `- WhatsApp: ${siteConfig.contacts.primaryWhatsappDisplay}`,
    `- Email: ${siteConfig.contacts.email}`,
    `- Hours: ${siteConfig.hours.weekdays} | ${siteConfig.hours.saturday}`,
    `- Live Rental & Buy Store: ${siteConfig.webstore.storeUrl}`,
    `- Live AI Forklift Assistant: ${siteConfig.webstore.aiAgentUrl}`,
    "",
    "## Primary Pages",
    `- Homepage: ${SITE_URL}/`,
    `- Forklift Rental Fleet: ${SITE_URL}/rental/`,
    `- New & Used Sales + Trade-In: ${SITE_URL}/sales/`,
    `- Maintenance, Reconditioning, Racking & Parts: ${SITE_URL}/services/`,
    `- About Alpha Forklifts: ${SITE_URL}/about/`,
    `- Buyer Guides: ${SITE_URL}/blog/`,
    `- Contact: ${SITE_URL}/contact/`,
    `- Bahasa Malaysia: ${SITE_URL}/ms/ | Chinese: ${SITE_URL}/zh/`,
    "",
    "## Core Brands",
    ...siteConfig.coreBrands.map(
      (b) => `- ${b.name} (${b.role}): ${b.summary}`
    ),
    "",
    "## Rental Equipment Range",
    ...rentalCategories.map(
      (c) => `- ${c.title} (${c.capacityRange}): ${SITE_URL}/rental/#${c.id} — ${c.summary}`
    ),
    "",
    "## Featured Sales Units",
    ...featuredSalesUnits.map((u) => {
      const priceLabel = u.priceSingle
        ? u.priceSingle
        : `New: ${u.priceNew} | Used: ${u.priceUsed}`;
      return `- ${u.title} (${u.brand}, ${u.condition}, ${u.capacity}, ${priceLabel})`;
    }),
    "",
    "## Buyer Guides",
    ...blogArticles.map((a) => `- ${a.title}: ${SITE_URL}/blog/${a.slug}/`),
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
