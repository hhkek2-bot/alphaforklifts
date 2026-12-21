import type { MediaAssetKey } from "./media";

export interface RentalCategory {
  id: string;
  title: string;
  capacityRange: string;
  environment: string;
  summary: string;
  specs: string[];
  imageKey: MediaAssetKey;
  storeCategoryUrl: string;
}

export interface LiveStoreRentalUnit {
  model: string;
  category: string;
  dailySgd: string;
  weeklySgd: string;
  monthlySgd: string;
  storeUrl: string;
}

export const rentalCategories: RentalCategory[] = [
  {
    id: "diesel-forklift",
    title: "Diesel Counterbalance Forklifts",
    capacityRange: "1.5T to 25 Tons",
    environment: "Outdoor Yards, Container Loading & Heavy Industry",
    summary:
      "Heavy-duty diesel forklifts including Toyota 8FD, HELI, Mitsubishi, Komatsu, and Nissan models for yard work, container stuffing, and continuous outdoor shifts.",
    specs: [
      "Lifting capacities from 1.5 ton to 25 tons",
      "Standard 3m to 6m high-mast & container-mast options",
      "Side-shifter, fork extensions & safety packages available",
    ],
    imageKey: "toyotaDiesel8fd30",
    storeCategoryUrl:
      "https://onstore.alphaforklifts.com/equipments/diesel_forklift",
  },
  {
    id: "electric-forklift",
    title: "Electric Counterbalance Forklifts",
    capacityRange: "1.5 to 25 Tons (incl. 3-Wheeler up to 2T)",
    environment: "3PL Warehouses, Food/Pharma & Indoor Manufacturing",
    summary:
      "Zero-emission 4-wheel and compact 3-wheel electric forklifts from Toyota, HELI, and AntOn by Jungheinrich for clean indoor logistics and weatherproof yard operations.",
    specs: [
      "Electric counterbalance 1.5T to 25T · 3-wheel electric up to 2T",
      "Lead-acid traction or opportunity-charge Lithium-Ion options",
      "Low noise and tight turning radius for indoor aisles",
    ],
    imageKey: "toyotaElectric8fbn25",
    storeCategoryUrl:
      "https://onstore.alphaforklifts.com/equipments/electric_forklift",
  },
  {
    id: "reach-truck",
    title: "Electric Reach Trucks (Stand-On & Sit-On)",
    capacityRange: "Stand-On up to 3T · Sit-On up to 2.5T",
    environment: "High-Bay Selective Racking & 3PL Distribution Centres",
    summary:
      "Stand-on and sit-on electric reach trucks built for high-density pallet racking, narrow aisles, and multi-tier warehouse retrieval.",
    specs: [
      "Stand-on reach trucks up to 3 tons · Sit-on up to 2.5 tons",
      "High-mast elevation for multi-level warehouse racking",
      "Toyota 7FBR / 8FBR / 8FBRS / 8FBRE & Komatsu units in fleet",
    ],
    imageKey: "reachTruckStudio",
    storeCategoryUrl:
      "https://onstore.alphaforklifts.com/equipments/reach_truck",
  },
  {
    id: "electric-stacker",
    title: "Electric Stackers & Pallet Trucks",
    capacityRange: "Up to 1.4–1.5 Tons",
    environment: "Mezzanines, Retail Storerooms & Light Racking",
    summary:
      "Compact pedestrian stackers and electric pallet trucks for confined loading bays, goods lifts, and short-run pallet movement.",
    specs: [
      "Electric stackers up to 1.4 tons",
      "Tight footprint for tight corridors and cargo lifts",
      "Simple plug-in charging for daily warehouse turns",
    ],
    imageKey: "stackerStudio",
    storeCategoryUrl:
      "https://onstore.alphaforklifts.com/equipments/electric_stacker",
  },
  {
    id: "scissor-lift",
    title: "Electric Scissor Lifts",
    capacityRange: "Lifting up to 16m",
    environment: "Warehouse Fit-Out, M&E Maintenance & Facade Work",
    summary:
      "Vertical aerial work platforms (including Haulotte and Genie units) for warehouse lighting, racking inspection, ducting, and M&E installation.",
    specs: [
      "Working heights up to 16 metres",
      "Non-marking indoor tyres & extendable platform decks",
      "Daily, weekly, and project-term rental terms",
    ],
    imageKey: "scissorLiftYard",
    storeCategoryUrl:
      "https://onstore.alphaforklifts.com/equipments/electric_scissor_lift",
  },
  {
    id: "double-deep-pantograph",
    title: "HELI Lithium-Ion G Series Double Deep / Pantograph",
    capacityRange: "1.45 – 2 Tons · Lift 6,860 – 10,700 mm",
    environment: "High-Density Double-Deep Racking & Narrow-Aisle 3PLs",
    summary:
      "HELI Lithium-Ion G Series narrow-aisle double-deep pantograph reach trucks engineered for 1.45–2 ton deep-reach pallet storage up to 10.7 metres.",
    specs: [
      "1.45 to 2 ton capacity · Lifting height 6,860 – 10,700 mm",
      "Scissor pantograph reach mechanism for double-deep racking",
      "Zero-maintenance Lithium-Ion battery for multi-shift 3PL use",
    ],
    imageKey: "heliDoubleDeepReach",
    storeCategoryUrl:
      "https://onstore.alphaforklifts.com/equipments/reach_truck",
  },
];

export const liveRentalRatesSnapshot: LiveStoreRentalUnit[] = [
  {
    model: "2013 Toyota 8FD25 Diesel Forklift (2.5T)",
    category: "Diesel Forklift",
    dailySgd: "SGD 280",
    weeklySgd: "SGD 500",
    monthlySgd: "SGD 900",
    storeUrl: "https://onstore.alphaforklifts.com/equipments/diesel_forklift",
  },
  {
    model: "2009 Toyota 8FD30 Diesel Forklift (3.0T)",
    category: "Diesel Forklift",
    dailySgd: "SGD 250",
    weeklySgd: "SGD 500",
    monthlySgd: "SGD 800",
    storeUrl: "https://onstore.alphaforklifts.com/equipments/diesel_forklift",
  },
  {
    model: "2020 Toyota 8FBN25 Electric Forklift (2.5T)",
    category: "Electric Forklift",
    dailySgd: "SGD 500",
    weeklySgd: "SGD 650",
    monthlySgd: "SGD 750",
    storeUrl: "https://onstore.alphaforklifts.com/equipments/electric_forklift",
  },
  {
    model: "Toyota 8FBR15 Reach Truck (1.5T)",
    category: "Reach Truck",
    dailySgd: "Request Quote",
    weeklySgd: "Request Quote",
    monthlySgd: "Request Quote",
    storeUrl: "https://onstore.alphaforklifts.com/equipments/reach_truck",
  },
  {
    model: "2012 Caterpillar DP55N Diesel Forklift (5.5T)",
    category: "Heavy Diesel Forklift",
    dailySgd: "SGD 380",
    weeklySgd: "SGD 950",
    monthlySgd: "SGD 1,500",
    storeUrl: "https://onstore.alphaforklifts.com/equipments/diesel_forklift",
  },
  {
    model: "HELI CPD35 – 3.5 Ton Lithium-Ion Battery Forklift",
    category: "Lithium-Ion Electric Forklift",
    dailySgd: "Request Quote",
    weeklySgd: "Request Quote",
    monthlySgd: "Request Quote",
    storeUrl: "https://onstore.alphaforklifts.com/equipments/electric_forklift",
  },
];

export const rentalBenefits = [
  {
    title: "Short-Term Surge & Breakdown Cover",
    description:
      "Deploy backup forklifts quickly during seasonal peaks, container surges, or unplanned machine downtime without overcapitalising.",
  },
  {
    title: "3PL & Long-Term Fleet Contracts",
    description:
      "Multi-unit rental fleets tailored for 3PL logistics hubs, cold-chain facilities, and manufacturing lines with planned preventive servicing.",
  },
  {
    title: "Pre-Delivery Inspection & Technician Support",
    description:
      "Every rental truck is checked in our Yishun workshop before dispatch and backed by on-site troubleshooting and parts support.",
  },
];
