import type { MediaAssetKey } from "./media";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  readTime: string;
  imageKey: MediaAssetKey;
  directAnswer: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
  sections: GuideSection[];
}

export const homeFaqs: FaqItem[] = [
  {
    question: "Does Alpha Forklifts focus on forklift rental or sales in Singapore?",
    answer:
      "Both. Forklift rental remains our core operation—supplying short-term and long-term fleets to 3PLs, warehouses, and industrial plants across Singapore—while we also supply new HELI and AntOn by Jungheinrich forklifts, new and refurbished Toyota units, and used equipment trade-ins.",
  },
  {
    question: "Which main forklift brands do you carry for rental and purchase?",
    answer:
      "Our three core brands are Toyota (extensive owned rental and sales fleet including 8FD/8FB/8FBN/8FBR and 8FBP order pickers), HELI (new G Series diesel and weatherproof Lithium-Ion forklifts up to 25 tons, plus Double Deep / Pantograph reach trucks), and AntOn by Jungheinrich (Authorised Jungheinrich Partner for lithium-ion pallet trucks, stackers, and 4-wheel electric forklifts). We also service and trade Mitsubishi, Komatsu, Nissan, TCM, Hyster, Genie, and JLG.",
  },
  {
    question: "Can I check live forklift rental rates and available used units online?",
    answer:
      "Yes. You can browse live rental listings and used equipment for sale directly on our official online store at onstore.alphaforklifts.com, or ask the Alpha Forklifts AI Assistant on this website to shortlist models by tonnage, lift height, and rental duration.",
  },
  {
    question: "Do you accept trade-ins when upgrading to a new or refurbished forklift?",
    answer:
      "Yes. Alpha Forklifts offers trade-in options for your existing used forklifts when you purchase new HELI or AntOn by Jungheinrich units or upgrade to one of our reconditioned Approved Trucks.",
  },
  {
    question: "What maintenance and servicing packages do you provide in Singapore?",
    answer:
      "We offer Ad-hoc, Monthly, Bi-Monthly, Quarterly, and Yearly maintenance programs covering labour and transport, exterior safety checks, operation tests, hydraulic and service checks, electrical tests, and engine inspections at your site or our Yishun workshop.",
  },
];

export const blogArticles: BlogArticle[] = [
  {
    slug: "diesel-vs-electric-forklift-singapore-warehouse",
    category: "Buyer Guide",
    title: "Diesel vs Electric Forklift in Singapore: How to Choose for Your Site",
    metaDescription:
      "Compare diesel (1.5T–25T) and lithium-ion or lead-acid electric forklifts in Singapore by indoor air quality, yard terrain, shift hours, and cost.",
    publishedAt: "2026-12-01",
    readTime: "4 min read",
    imageKey: "toyotaLineup",
    directAnswer:
      "Choose an electric forklift (such as Toyota 8FBN, HELI Lithium-Ion, or AntOn by Jungheinrich) for indoor warehouses, 3PLs, and weatherproof yard operations where zero fumes and tight turning matter. Choose a diesel forklift (1.5T to 25 Tons) for heavy yards, container stuffing, and continuous outdoor shifts.",
    table: {
      headers: [
        "Factor",
        "Diesel Counterbalance (1.5T – 25 Tons)",
        "Lead-Acid / Lithium-Ion Battery (1.5T – 25 Tons)",
      ],
      rows: [
        [
          "Primary Environment",
          "Outdoor yards, loading bays, heavy timber/steel",
          "Indoor 3PL warehouses, cleanrooms & weatherproof outdoor yards",
        ],
        [
          "Emissions & Noise",
          "Exhaust emissions & engine noise (outdoor ventilated)",
          "Zero tailpipe emissions & low indoor operating noise",
        ],
        [
          "Refuelling / Charging",
          "Instant diesel refill for continuous heavy outdoor use",
          "Lithium-Ion opportunity charging during operator breaks",
        ],
        [
          "Routine Maintenance",
          "Engine oil, filters, radiator, exhaust & fuel system",
          "Fewer wear fluids; check brakes, mast, tyres & battery",
        ],
      ],
    },
    sections: [
      {
        heading: "1. Match Powertrain to Indoor Ventilation and Floor Type",
        paragraphs: [
          "In enclosed Singapore warehouses and 3PL logistics hubs, diesel exhaust quickly builds up fumes and heat. Electric forklifts and reach trucks remove tailpipe emissions completely and pair cleanly with non-marking tyres.",
          "For open construction yards, steel stockists, and heavy container or machinery lifts up to 25 tons, diesel and weatherproof heavy Lithium-Ion forklifts both deliver strong continuous gradeability.",
        ],
      },
      {
        heading: "2. Lead-Acid vs Lithium-Ion for Multi-Shift 3PLs",
        paragraphs: [
          "Traditional lead-acid batteries require dedicated charging bays, battery watering, and spare battery swaps on 2- or 3-shift sites. Modern Lithium-Ion models such as AntOn by Jungheinrich (CBH 2.0, CBM 2.5–3.5) and HELI Li-Ion forklifts charge opportunistically during lunch and shift handovers with zero watering.",
        ],
      },
      {
        heading: "3. Next Step Before Ordering",
        paragraphs: [
          "Confirm your heaviest pallet weight, maximum racking beam height, lowest doorway clearance, and daily shift hours, then WhatsApp our Yishun desk on +65 8683 7138 for a fast unit shortlist.",
        ],
      },
    ],
  },
  {
    slug: "forklift-rental-vs-buying-used-singapore",
    category: "Fleet Strategy",
    title: "Forklift Rental vs Buying a Used Forklift in Singapore",
    metaDescription:
      "Should your Singapore warehouse rent a forklift or buy a refurbished unit? Compare upfront cashflow, maintenance coverage, and 3PL contract flexibility.",
    publishedAt: "2026-12-05",
    readTime: "4 min read",
    imageKey: "rentalFleetRow",
    directAnswer:
      "Rent a forklift when your warehouse volume fluctuates, you hold a fixed-term 3PL contract, or you want maintenance bundled into one monthly operating expense. Buy a new HELI, AntOn by Jungheinrich, or refurbished Toyota unit when daily utilisation is steady over 3+ years and you want asset ownership.",
    table: {
      headers: [
        "Decision Criteria",
        "Short / Long-Term Rental",
        "Buy New or Refurbished Truck",
      ],
      rows: [
        [
          "Capital Outlay",
          "Low upfront cost; predictable daily, weekly, or monthly fee",
          "Capital purchase (lower entry on refurbished Toyota units)",
        ],
        [
          "Seasonal Peaks & Breakdowns",
          "Add or swap units fast without idle yard assets",
          "Fixed fleet capacity unless supplemented by rental",
        ],
        [
          "Maintenance Burden",
          "Supported under rental maintenance agreement",
          "Optional Monthly / Bi-Monthly / Quarterly Alpha service plan",
        ],
        [
          "Upgrade Flexibility",
          "Scale up or switch tonnage as warehouse contracts shift",
          "Trade in existing unit toward a newer electric or diesel model",
        ],
      ],
    },
    sections: [
      {
        heading: "1. When Rental Wins for 3PLs and Contractors",
        paragraphs: [
          "Many Singapore 3PLs run multi-unit rental fleets because contract volumes shift every 12 to 24 months. Renting keeps balance-sheet capital free and ensures fast replacement or technician response if a truck develops a fault mid-shift.",
        ],
      },
      {
        heading: "2. When Buying Refurbished or New Lithium-Ion Pays Off",
        paragraphs: [
          "If your facility operates stable core shifts year-round, owning a refurbished Toyota 7FD/8FD or 8FBN unit—or stepping into a new AntOn by Jungheinrich or HELI truck—reduces multi-year cost per operating hour. Alpha Forklifts also accepts used forklift trade-ins to offset upgrade cost.",
        ],
      },
    ],
  },
  {
    slug: "reach-truck-vs-counterbalance-aisle-width-guide",
    category: "Warehouse Fitment",
    title: "Reach Truck vs Counterbalance Forklift: Aisle Width & Racking Fitment",
    metaDescription:
      "Know when a Singapore warehouse needs a stand-on, sit-on, or double-deep pantograph reach truck versus a counterbalance forklift for pallet racking.",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    imageKey: "workshopService",
    directAnswer:
      "Select a reach truck or double-deep pantograph model when selective pallet racking exceeds 4.5 metres or when warehouse aisles are narrow, allowing more pallet positions per square foot. Select a diesel counterbalance or standard electric forklift when you also load lorries and containers directly from ground level.",
    table: {
      headers: [
        "Feature",
        "Diesel Counterbalance & Electric Forklifts",
        "Electric Reach Truck (Stand-On / Sit-On)",
      ],
      rows: [
        [
          "Typical Aisle Need",
          "Wider turning aisle (3-wheel tighter than 4-wheel)",
          "Narrower high-bay racking aisles",
        ],
        [
          "Mast & Lift Height",
          "Typically 3.0 m – 6.0 m",
          "High-bay warehouse racking elevations (up to 10.7 m on Double Deep)",
        ],
        [
          "Outdoor / Dock Ramp Use",
          "Yes — large tyres handle dock plates & outdoor tarmac",
          "Smooth indoor concrete warehouse floors only",
        ],
        [
          "Core Models at Alpha",
          "Toyota 8FBN / 8FD, HELI, AntOn CBH/CBM",
          "Toyota 7FBR / 8FBR / 8FBRS / 8FBRE, HELI Double Deep G Series / Pantograph",
        ],
      ],
    },
    sections: [
      {
        heading: "1. Three Measurements to Send Before Choosing a Truck",
        paragraphs: [
          "Before booking a rental or purchasing, measure three numbers inside your warehouse so the truck clears every beam and doorway cleanly:",
        ],
        bullets: [
          "Clear aisle width between rack faces (not upright-to-upright if pallets overhang).",
          "Top beam height plus pallet height to confirm required free-lift and maximum fork height.",
          "Lowest roller-shutter or container door height so the collapsed mast fits underneath.",
        ],
      },
      {
        heading: "2. Need Racking Layout Advice Alongside Forklift Selection?",
        paragraphs: [
          "Alpha Forklifts supports both racking layout planning and fleet supply so aisle spacing, rack beam loads, and reach-truck or double-deep pantograph turning geometry work together on day one.",
        ],
      },
    ],
  },
  {
    slug: "forklift-maintenance-checklist-singapore",
    category: "Maintenance & Safety",
    title: "Preventive Forklift Maintenance Schedule: Monthly, Bi-Monthly & Quarterly Checks",
    metaDescription:
      "Practical forklift servicing schedule for Singapore warehouses covering exterior safety, hydraulic tests, battery checks, and engine inspections.",
    publishedAt: "2026-12-12",
    readTime: "3 min read",
    imageKey: "spareParts",
    directAnswer:
      "Regular preventive maintenance prevents costly hydraulic, transmission, and traction-battery failures during peak warehouse shifts. Depending on daily operating hours, Singapore fleets typically schedule Monthly, Bi-Monthly, or Quarterly technician servicing covering exterior safety, operation, hydraulic, electrical, and engine checks.",
    table: {
      headers: ["Inspection Area", "What Technicians Check", "Why It Prevents Downtime"],
      rows: [
        [
          "Exterior & Safety",
          "Tyres, forks, safety beacons, blue spots, horn & seat switch",
          "Maintains bizSAFE site compliance and safe operator visibility",
        ],
        [
          "Operation & Hydraulics",
          "Mast chains, lift/tilt cylinders, hoses & control valves",
          "Catches oil weeping and chain stretch before mast failure",
        ],
        [
          "Electrical & Battery",
          "Contactors, wiring harnesses, cell voltage & charger output",
          "Protects traction motors and extends battery cycle life",
        ],
        [
          "Engine & Drivetrain",
          "Engine oil, air/fuel filters, cooling system & brake response",
          "Prevents overheating and sudden yard breakdowns",
        ],
      ],
    },
    sections: [
      {
        heading: "1. Match Servicing Frequency to Shift Intensity",
        paragraphs: [
          "Single-shift light warehouses often run well on Quarterly or Bi-Monthly programs, while busy 3PL facilities and multi-shift factories rely on Monthly servicing to catch tyre wear, hose abrasion, and brake wear early.",
        ],
      },
      {
        heading: "2. Full 4-Stage Workshop Reconditioning for Older Units",
        paragraphs: [
          "When an older forklift needs more than routine servicing, Alpha Forklifts runs a 4-stage workshop reconditioning flow—Cleaning & Disassembly, Repair & Installation, Inspection & Painting, and Completion testing.",
        ],
      },
    ],
  },
];
