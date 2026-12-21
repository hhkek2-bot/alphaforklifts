import type { MediaAssetKey } from "./media";

export interface SalesUnitCard {
  id: string;
  brand: "Toyota" | "HELI" | "AntOn by Jungheinrich";
  condition: "New" | "Refurbished / Used" | "New / Refurbished / Used";
  title: string;
  capacity: string;
  liftHeight: string;
  powertrain: string;
  modelsLine?: string;
  priceNew?: string;
  priceUsed?: string;
  priceSingle?: string;
  highlights: string[];
  imageKey: MediaAssetKey;
  storeUrl: string;
}

export const featuredSalesUnits: SalesUnitCard[] = [
  {
    id: "anton-ptl-15",
    brand: "AntOn by Jungheinrich",
    condition: "New",
    title: "AntOn PTL 1.5 Electric Pallet Truck",
    capacity: "1.5T (1,500 kg)",
    liftHeight: "105 mm",
    powertrain: "Lithium-Ion Electric",
    priceSingle: "From SGD 1,200",
    highlights: [
      "Zero-maintenance Lithium-Ion opportunity charging",
      "Compact chassis for lorries, docks & tight aisles",
      "Backed by Jungheinrich-engineered simplicity",
    ],
    imageKey: "antonPtl15",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "anton-psm-12",
    brand: "AntOn by Jungheinrich",
    condition: "New",
    title: "AntOn PSM 1.2 Electric Stacker",
    capacity: "1.2T (1,200 kg)",
    liftHeight: "2,430 – 3,530 mm",
    powertrain: "Lithium-Ion Electric",
    priceSingle: "From SGD 2,800",
    highlights: [
      "Efficient stacking for light-to-medium warehouse racking",
      "No battery watering or acid maintenance",
      "Ready-to-deploy operator controls",
    ],
    imageKey: "antonPsm12",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "anton-cbh-cbm",
    brand: "AntOn by Jungheinrich",
    condition: "New",
    title: "AntOn CBH 2.0 & CBM 2.5–3.5 Forklifts",
    capacity: "2.0T – 3.5T",
    liftHeight: "3,000 – 4,500 mm",
    powertrain: "Lithium-Ion 4-Wheel Electric",
    priceSingle: "Request Quote",
    highlights: [
      "Stable 4-wheel counterbalance geometry from 2.0T to 3.5T",
      "Fast opportunity charging between warehouse shifts",
      "Suitable for indoor and sheltered dock operations",
    ],
    imageKey: "antonCbh20",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "anton-cbm-35",
    brand: "AntOn by Jungheinrich",
    condition: "New",
    title: "AntOn CBM 2.5–3.5 Heavy Electric",
    capacity: "2.5T / 3.0T / 3.5T",
    liftHeight: "3,000 – 4,500 mm",
    powertrain: "Lithium-Ion 4-Wheel Electric",
    priceSingle: "Request Quote",
    highlights: [
      "Heavy electric counterbalance for 2.5T–3.5T pallet loads",
      "Lower energy & servicing cost vs legacy IC fleets",
      "Trade-in welcome for older diesel or electric units",
    ],
    imageKey: "antonCbm35",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "heli-g-diesel",
    brand: "HELI",
    condition: "New",
    title: "HELI G Series Diesel Forklifts",
    capacity: "2.5T – 25T",
    liftHeight: "3,000 – 6,000 mm",
    powertrain: "Industrial Diesel",
    priceSingle: "Request Quote",
    highlights: [
      "High-torque yard handling for timber, steel & containers",
      "Rugged drivetrain with accessible service points",
      "Available with fork extensions & attachments",
    ],
    imageKey: "heliDiesel7t",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "heli-li-ion-heavy",
    brand: "HELI",
    condition: "New",
    title: "HELI Lithium-Ion Electric Forklifts",
    capacity: "2.5T – 25T",
    liftHeight: "3,000 – 6,000 mm",
    powertrain: "Lithium-Ion (Weatherproof)",
    priceSingle: "Request Quote",
    highlights: [
      "Zero tailpipe emissions for indoor warehouses & outdoor yards",
      "Fast charging suited to multi-shift 3PL operations",
      "Lower long-term fuel and maintenance overhead",
    ],
    imageKey: "heliElectric5t",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "toyota-electric-lineup",
    brand: "Toyota",
    condition: "New / Refurbished / Used",
    title: "Toyota 8FB / 8FBN / 7FB25 Electric",
    capacity: "1.5T – 3.5T",
    liftHeight: "3,000 – 6,000 mm",
    powertrain: "4-Wheel Electric",
    modelsLine: "8FB15/20/25 · 8FBN15/20/25/30 · 8FBH25 · 7FB25",
    priceNew: "Request Quote",
    priceUsed: "From SGD 14,000",
    highlights: [
      "System of Active Stability (SAS) & proven Toyota resale value",
      "Available new or selected from our maintained Singapore fleet",
      "Inspected and reconditioned before handover",
    ],
    imageKey: "toyotaSalesElectric",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "toyota-diesel-lineup",
    brand: "Toyota",
    condition: "New / Refurbished / Used",
    title: "Toyota 8FD & 7FD Diesel Forklifts",
    capacity: "2.5T – 12T",
    liftHeight: "3,000 – 6,000 mm",
    powertrain: "Industrial Diesel",
    modelsLine: "8FD25/30/45/50 · 7FD25/30/45/50",
    priceNew: "Request Quote",
    priceUsed: "From SGD 12,000",
    highlights: [
      "Deep ready stock of Toyota diesel units in Singapore",
      "4-stage workshop cleaning, repair, inspection & repainting",
      "Optional trade-in for existing forklifts",
    ],
    imageKey: "toyotaSalesDiesel",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
  {
    id: "toyota-used-reach",
    brand: "Toyota",
    condition: "Refurbished / Used",
    title: "Toyota 7FBR / 8FBR / 8FBRE Reach Trucks",
    capacity: "1.0T – 2.5T",
    liftHeight: "High-Bay Racking",
    powertrain: "Electric Reach Truck",
    modelsLine: "7FBR · 8FBR · 8FBRS · 8FBRE",
    priceSingle: "From SGD 8,500",
    highlights: [
      "Stand-on and sit-on narrow-aisle reach configurations",
      "Workshop-tested hydraulics, mast chains & steering",
      "Direct purchase or rent-to-try pathway",
    ],
    imageKey: "toyotaSalesReach",
    storeUrl: "https://onstore.alphaforklifts.com/buy",
  },
];

export const tradeInHighlights = [
  {
    title: "Trade In Used Forklifts Toward Upgrades",
    description:
      "Upgrading from older diesel or lead-acid units? Trade in your used equipment when purchasing new HELI, AntOn by Jungheinrich, or refurbished Toyota forklifts.",
  },
  {
    title: "Approved Trucks — 4-Stage Quality Assurance",
    description:
      "Every pre-owned unit undergoes cleaning & disassembly, mechanical/electrical repair, functional load inspection, and protective repainting before delivery.",
  },
  {
    title: "Live Online Inventory & AI Spec Match",
    description:
      "Browse live buy listings on onstore.alphaforklifts.com/buy or ask the Alpha Forklifts AI Assistant for instant lift-height and aisle recommendations.",
  },
];
