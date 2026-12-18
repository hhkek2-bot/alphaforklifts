import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/LegacyRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Rental Fleet",
  robots: { index: false, follow: true },
};

export default function LegacyAllProductsPage() {
  return <LegacyRedirect to="/rental/" label="Forklift Rental Fleet" />;
}
