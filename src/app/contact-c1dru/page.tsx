import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/LegacyRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Contact Alpha Forklifts",
  robots: { index: false, follow: true },
};

export default function LegacyContactPage() {
  return <LegacyRedirect to="/contact/" label="Contact Alpha Forklifts" />;
}
