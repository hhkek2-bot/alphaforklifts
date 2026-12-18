import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/LegacyRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Forklift Sales",
  robots: { index: false, follow: true },
};

export default function LegacyProductsPage() {
  return <LegacyRedirect to="/sales/" label="Forklift Sales & Trade-In" />;
}
