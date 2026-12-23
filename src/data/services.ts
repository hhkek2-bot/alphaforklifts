import type { MediaAssetKey } from "./media";

export interface ServicePillar {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
}

export const servicePillars: ServicePillar[] = [
  {
    id: "maintenance",
    title: "Planned Preventive Maintenance",
    summary:
      "Tailored maintenance schedules across diesel, LPG, and electric forklifts to cut unplanned downtime and extend component life.",
    bullets: [
      "Flexible Ad-hoc, Monthly, Bi-Monthly, Quarterly & Yearly packages",
      "On-site repair, electrical diagnostics & engine servicing",
      "Consistent technician records across multi-unit 3PL fleets",
    ],
  },
  {
    id: "reconditioning",
    title: "4-Stage Forklift Reconditioning",
    summary:
      "Refurbishing used trucks to strict quality assurance standards so older fleets return to dependable daily operation.",
    bullets: [
      "01 Cleaning & Disassembly — full strip-down and chassis degreasing",
      "02 Repair & Installation — engine, transmission, mast & hydraulics",
      "03 Inspection & Painting — functional testing & protective finish",
      "04 Completion — final operational sign-off and delivery readiness",
    ],
  },
  {
    id: "racking-consultation",
    title: "Warehouse Racking & Layout Support",
    summary:
      "Practical advice on warehouse aisle widths, selective racking layout, and equipment matching for new setups or expansions.",
    bullets: [
      "Racking system design & installation support",
      "Aisle-width matching for reach trucks, stackers & 3-wheel forklifts",
      "Safety standard compliance for busy logistics hubs",
    ],
  },
];

export const maintenanceMatrix = {
  headers: ["Maintenance Scope", "Ad-hoc", "Monthly", "Bi-Monthly", "Quarterly", "Yearly"],
  rows: [
    { item: "Labour & Transport", checks: [true, true, true, true, true] },
    { item: "Exterior & Safety Check", checks: [true, true, true, true, true] },
    { item: "Operation & Hydraulic Test", checks: [true, true, true, true, true] },
    { item: "Preventive Service & Filters", checks: [true, true, true, true, true] },
    { item: "Electrical & Battery System Test", checks: [true, true, true, true, true] },
    { item: "Engine & Drivetrain Test", checks: [true, true, true, true, true] },
  ],
};

export interface PartsCategory {
  title: string;
  description: string;
  imageKey: MediaAssetKey;
}

export const partsAndAccessories: PartsCategory[] = [
  {
    title: "Forklift Spare Parts & Engine Overhaul",
    description:
      "Genuine and replacement filters, hydraulic hoses, seal kits, brake shoes, mast rollers, alternators, and full engine overhaul support.",
    imageKey: "spareParts",
  },
  {
    title: "PU & Solid Pneumatic Tyres",
    description:
      "Polyurethane load wheels for reach trucks and solid pneumatic tyres for diesel counterbalance and electric forklifts.",
    imageKey: "partsTyres",
  },
  {
    title: "Traction & Lithium-Ion Batteries + Battery Water",
    description:
      "Lead-acid traction battery cells, zero-maintenance Lithium-Ion upgrades, and deionised battery water supply.",
    imageKey: "partsBattery",
  },
  {
    title: "Hand Pallet Trucks, Fork Extensions & Safety Add-Ons",
    description:
      "Manual pallet jacks, slip-on fork extensions, beacons, blue spotlights, reverse alarms, and warehouse safety add-ons.",
    imageKey: "partsSafety",
  },
];
