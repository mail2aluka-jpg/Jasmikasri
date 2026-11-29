import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";
import { getBranding } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Jasmika Sri Entertainment — Creative philosophy, disciplines, story, experience, and direct contact channels.",
};

export default function AboutPage() {
  const branding = getBranding();
  return <AboutPageClient logoSrc={branding.logo} />;
}
