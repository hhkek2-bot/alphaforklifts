import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/LegacyRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Forklift Services",
  robots: { index: false, follow: true },
};

export default function LegacyServicesPage() {
  return <LegacyRedirect to="/services/" label="Services & Parts" />;
}
