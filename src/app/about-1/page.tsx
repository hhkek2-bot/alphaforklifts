import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/LegacyRedirect";

export const metadata: Metadata = {
  title: "Redirecting to About Alpha Forklifts",
  robots: { index: false, follow: true },
};

export default function LegacyAboutPage() {
  return <LegacyRedirect to="/about/" label="About Alpha Forklifts" />;
}
