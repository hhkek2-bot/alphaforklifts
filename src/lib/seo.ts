import type { Metadata } from "next";
import { IS_PREVIEW_NOINDEX, SITE_URL, siteConfig } from "@/data/site";

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
  imagePath?: string;
  locale?: "en_SG" | "ms_MY" | "zh_SG";
  hreflangHome?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  absoluteTitle = false,
  imagePath = "/images/alpha/hero-fleet-yard.webp",
  locale = "en_SG",
  hreflangHome = false,
}: PageMetaInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const shouldNoIndex = IS_PREVIEW_NOINDEX || noIndex;
  const ogImageUrl = imagePath.startsWith("http")
    ? imagePath
    : `${SITE_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;

  const languages = hreflangHome
    ? {
        "en-SG": `${SITE_URL}/`,
        "ms-MY": `${SITE_URL}/ms/`,
        "zh-Hans-SG": `${SITE_URL}/zh/`,
        "x-default": `${SITE_URL}/`,
      }
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    robots: shouldNoIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.shortName,
      locale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1072,
          height: 670,
          alt: `${siteConfig.shortName} — Forklift Rental, New & Used Sales & Servicing in Singapore`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}${siteConfig.logoPath}`,
    image: `${SITE_URL}/images/alpha/hero-fleet-yard.webp`,
    description: siteConfig.aboutSummary,
    telephone: siteConfig.contacts.primaryOfficeDisplay,
    email: siteConfig.contacts.email,
    sameAs: [siteConfig.webstore.storeUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: "Singapore",
      postalCode: siteConfig.address.postalCode,
      addressCountry: "SG",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:30",
        closes: "13:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+65 8683 7138",
        contactType: "sales",
        areaServed: "SG",
        availableLanguage: ["English", "Chinese", "Malay"],
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.contacts.primaryOfficeDisplay,
        contactType: "customer service",
        areaServed: "SG",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "Singapore",
    },
    knowsAbout: [
      "Forklift Rental Singapore",
      "Toyota Forklift Rental and Sales",
      "HELI Diesel and Lithium-Ion Forklifts",
      "HELI Lithium-Ion Double Deep Pantograph Reach Trucks",
      "AntOn by Jungheinrich Material Handling Equipment",
      "Electric Reach Trucks and Stackers",
      "Electric Scissor Lifts",
      "Forklift Preventive Maintenance and Reconditioning",
      "Warehouse Racking Systems Support",
      "Forklift Spare Parts and Traction Batteries",
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
