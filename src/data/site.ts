const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://alphaforklifts.com"
).trim();
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const IS_PREVIEW_NOINDEX =
  process.env.NEXT_PUBLIC_PREVIEW_NOINDEX === "true";

export function buildWhatsAppUrl(
  phoneDigits: string,
  prefillMessage: string
): string {
  const clean = phoneDigits.replace(/[^0-9]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(prefillMessage)}`;
}

export const siteConfig = {
  legalName: "Alpha Forklifts Pte. Ltd.",
  shortName: "Alpha Forklifts",
  tagline:
    "Forklift Rental, New & Used Sales, Servicing & Parts in Singapore",
  logoPath: "/images/alpha/alpha-logo.png",
  emblemPath: "/images/alpha/alpha-emblem.png",
  bizSafeBadgePath: "/images/alpha/bizsafe-3.webp",
  aboutSummary:
    "Alpha Forklifts Pte. Ltd. supplies material handling rental fleets, new and refurbished forklifts, planned maintenance, warehouse racking support, and spare parts across Singapore—serving 3PLs, warehouses, manufacturing plants, and industrial sites from Yishun Industrial Street 1.",
  mission:
    "Help businesses move smarter, store better, and work faster with dependable forklifts, practical technical advice, and responsive after-sales support.",
  address: {
    street: "7 Yishun Industrial Street 1, #01-34",
    country: "Singapore",
    postalCode: "768162",
    full: "7 Yishun Industrial Street 1, #01-34, Singapore 768162",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=7+Yishun+Industrial+Street+1+Singapore+768162",
  },
  hours: {
    weekdays: "Mon–Fri: 8:30am – 5:30pm",
    saturday: "Sat: 8:30am – 1:00pm",
    closed: "Closed: Sunday & Public Holidays",
  },
  certifications: ["bizSAFE Level 3"],
  contacts: {
    email: "sales@alphaforklifts.com",
    emailHref: "mailto:sales@alphaforklifts.com",
    primaryWhatsappDigits: "6586837138",
    primaryWhatsappDisplay: "+65 8683 7138",
    primaryPhoneHref: "tel:+6586837138",
    primaryOfficeDisplay: "+65 6909 8371",
    primaryOfficeHref: "tel:+6569098371",
    officePhones: [
      { display: "+65 6909 8370", href: "tel:+6569098370" },
      { display: "+65 6909 8371", href: "tel:+6569098371" },
      { display: "+65 6909 8372", href: "tel:+6569098372" },
    ],
    mobilePhones: [
      { display: "+65 8683 7138", href: "tel:+6586837138", hasWhatsapp: true },
      { display: "+65 8811 7383", href: "tel:+6588117383", hasWhatsapp: false },
      { display: "+65 9092 6073", href: "tel:+6590926073", hasWhatsapp: false },
    ],
  },
  webstore: {
    enabled: true,
    storeUrl: "https://onstore.alphaforklifts.com/",
    buyUrl: "https://onstore.alphaforklifts.com/buy",
    storeLabel: "Online Store",
    aiAgentId: "69ed8a526b52d84588c5c309",
    aiAgentName: "Alpha Forklifts Assistant",
    aiAgentUrl:
      "https://onstore.alphaforklifts.com/ai?agent=69ed8a526b52d84588c5c309",
    aiAgentEmbedUrl:
      "https://onstore.alphaforklifts.com/ai/embed?agent=69ed8a526b52d84588c5c309&embed=1",
  },
  coreBrands: [
    {
      id: "toyota",
      name: "Toyota",
      role: "Rental Fleet & Pre-Owned / New Sales",
      summary:
        "Backbone of our Singapore rental and sales inventory—covering 8FD diesel counterbalance forklifts, 7FB/8FB/8FBN electric forklifts, 7FBR/8FBR/8FBRS/8FBRE reach trucks, and 8FBP electric order pickers backed by Toyota System of Active Stability (SAS).",
    },
    {
      id: "heli",
      name: "HELI",
      role: "New Diesel & Lithium-Ion Electric Forklifts",
      summary:
        "Cost-effective heavy-duty diesel trucks (such as the G Series from 1.5T to 25 Tons) and weatherproof Lithium-Ion electric forklifts (from 1.5T to 25 Tons) built for indoor warehouses and outdoor yards.",
    },
    {
      id: "anton",
      name: "AntOn by Jungheinrich",
      role: "Authorised Jungheinrich Partner · Lithium-Ion Range",
      summary:
        "Simple, reliable preconfigured lithium-ion warehouse trucks—PTL 1.5 pallet trucks, PSM 1.2 pedestrian stackers, and CBH 2.0 / CBM 2.5–3.5 4-wheel electric forklifts ready for fast deployment.",
    },
  ],
  additionalBrands: [
    "Jungheinrich",
    "Mitsubishi",
    "Komatsu",
    "Nissan",
    "TCM",
    "UniCarriers",
    "Hyster",
    "Genie",
    "JLG",
  ],
  navigation: [
    { label: "Rental Fleet", href: "/rental/" },
    { label: "Sales & Trade-In", href: "/sales/" },
    { label: "Services & Parts", href: "/services/" },
    { label: "About", href: "/about/" },
    { label: "Guides", href: "/blog/" },
    { label: "Contact", href: "/contact/" },
  ],
  footerLinks: {
    solutions: [
      { label: "Forklift Rental Singapore", href: "/rental/" },
      { label: "New & Used Forklift Sales", href: "/sales/" },
      { label: "Maintenance, Reconditioning & Parts", href: "/services/" },
      {
        label: "Online Rental & Buy Store",
        href: "https://onstore.alphaforklifts.com/",
        external: true,
      },
    ],
    company: [
      { label: "About Alpha Forklifts", href: "/about/" },
      { label: "Forklift Buyer Guides", href: "/blog/" },
      { label: "Contact & Yishun Yard", href: "/contact/" },
      { label: "Privacy Policy", href: "/privacy/" },
    ],
  },
} as const;
