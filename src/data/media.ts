export interface MediaItem {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const mediaAssets = {
  heroYard: {
    src: "/images/alpha/hero-fleet-yard.webp",
    alt: "Toyota counterbalance forklifts operating in an outdoor industrial material handling yard",
    width: 1072,
    height: 670,
  },
  toyotaLineup: {
    src: "/images/alpha/toyota-fleet-lineup.webp",
    alt: "Toyota electric counterbalance, diesel, reach truck, and warehouse material handling lineup",
    width: 1600,
    height: 1000,
  },
  rentalFleetRow: {
    src: "/images/alpha/rental-fleet-row.webp",
    alt: "Alpha Forklifts rental and pre-owned Toyota forklift fleet staged inside warehouse",
    width: 828,
    height: 466,
  },
  workshopService: {
    src: "/images/alpha/workshop-service-tech.webp",
    alt: "Alpha Forklifts technician inspecting and servicing an electric reach truck inside workshop",
    width: 958,
    height: 599,
  },
  approvedTrucks: {
    src: "/images/alpha/approved-refurbished-trucks.webp",
    alt: "Refurbished Toyota diesel, electric forklifts, and reach trucks inspected for sale and rental",
    width: 560,
    height: 350,
  },
  spareParts: {
    src: "/images/alpha/forklift-spare-parts.webp",
    alt: "Forklift spare parts, tyres, forks, radiators, seats, hydraulic pumps, and engine components",
    width: 750,
    height: 468,
  },
  toyotaDiesel8fd30: {
    src: "/images/alpha/toyota-diesel-8fd30.webp",
    alt: "Toyota 8FD30 diesel counterbalance forklift ready in Alpha Forklifts warehouse",
    width: 800,
    height: 500,
  },
  toyotaElectric8fbn25: {
    src: "/images/alpha/toyota-electric-8fbn25.webp",
    alt: "Toyota 4-wheel electric counterbalance forklift operating in a Singapore warehouse",
    width: 1200,
    height: 750,
  },
  toyotaSalesDiesel: {
    src: "/images/alpha/toyota-sales-diesel-studio.webp",
    alt: "Refurbished Toyota 8FD diesel counterbalance forklift studio view",
    width: 1200,
    height: 750,
  },
  toyotaSalesElectric: {
    src: "/images/alpha/toyota-sales-electric-studio.webp",
    alt: "Refurbished Toyota 8FBN electric counterbalance forklift studio view",
    width: 1200,
    height: 750,
  },
  toyotaSalesReach: {
    src: "/images/alpha/toyota-sales-reach-studio.webp",
    alt: "Refurbished Toyota electric reach truck studio view",
    width: 1200,
    height: 750,
  },
  toyotaCounterbalanceStudio: {
    src: "/images/alpha/toyota-counterbalance-studio.webp",
    alt: "Toyota counterbalance forklift studio view",
    width: 1200,
    height: 750,
  },
  heliDiesel7t: {
    src: "/images/alpha/heli-diesel-7t.webp",
    alt: "HELI G Series heavy diesel forklift",
    width: 1200,
    height: 750,
  },
  heliElectric5t: {
    src: "/images/alpha/heli-electric-5t.webp",
    alt: "HELI 5-ton lithium-ion electric counterbalance forklift",
    width: 1200,
    height: 750,
  },
  antonPtl15: {
    src: "/images/alpha/anton-ptl15.webp",
    alt: "AntOn by Jungheinrich PTL 1.5 electric pedestrian pallet truck",
    width: 1200,
    height: 750,
  },
  antonPsm12: {
    src: "/images/alpha/anton-psm12.webp",
    alt: "AntOn by Jungheinrich PSM 1.2 electric pedestrian stacker",
    width: 1200,
    height: 750,
  },
  antonCbh20: {
    src: "/images/alpha/anton-cbh20.webp",
    alt: "AntOn by Jungheinrich CBH 2.0 four-wheel electric counterbalance forklift",
    width: 1200,
    height: 750,
  },
  antonCbm35: {
    src: "/images/alpha/anton-cbm35.webp",
    alt: "AntOn by Jungheinrich CBM 2.5 to 3.5 ton electric counterbalance forklift",
    width: 1200,
    height: 750,
  },
  reachTruckStudio: {
    src: "/images/alpha/reach-truck-studio.webp",
    alt: "Electric stand-on reach truck for narrow-aisle warehouse racking",
    width: 800,
    height: 500,
  },
  stackerStudio: {
    src: "/images/alpha/stacker-studio.webp",
    alt: "Electric pedestrian stacker up to 1.4 tons for warehouse pallet handling",
    width: 800,
    height: 500,
  },
  telehandlerStudio: {
    src: "/images/alpha/telehandler-studio.webp",
    alt: "All-terrain telescopic handler forklift for construction and industrial sites",
    width: 800,
    height: 500,
  },
  boomLiftStudio: {
    src: "/images/alpha/boom-lift-studio.webp",
    alt: "Articulated aerial boom lift for high-reach site work",
    width: 800,
    height: 500,
  },
  heliDoubleDeepReach: {
    src: "/images/alpha/heli-double-deep-reach.webp",
    alt: "HELI Lithium-Ion G Series Double Deep pantograph electric reach truck in high-bay warehouse",
    width: 1200,
    height: 750,
  },
  scissorLiftYard: {
    src: "/images/alpha/scissor-lift-yard.webp",
    alt: "Electric scissor lift fleet up to 16 metres working height",
    width: 800,
    height: 500,
  },
  partsTyres: {
    src: "/images/alpha/parts-tyres.webp",
    alt: "Polyurethane and solid pneumatic forklift tyres",
    width: 1200,
    height: 750,
  },
  partsBattery: {
    src: "/images/alpha/parts-battery.webp",
    alt: "Industrial forklift traction battery pack",
    width: 1200,
    height: 750,
  },
  partsPalletTruck: {
    src: "/images/alpha/parts-pallet-truck.webp",
    alt: "Manual hand pallet truck for warehouse floor transport",
    width: 1200,
    height: 750,
  },
  partsSafety: {
    src: "/images/alpha/parts-safety.webp",
    alt: "Forklift safety lights, beacons, alarms, and mirrors",
    width: 1200,
    height: 750,
  },
} satisfies Record<string, MediaItem>;

export type MediaAssetKey = keyof typeof mediaAssets;
