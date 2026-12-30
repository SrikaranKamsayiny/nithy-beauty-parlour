import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";
import { getSiteSettings } from "@/lib/api/catalogue";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default async function AboutPage() {
  return <AboutSection settings={await getSiteSettings()} headingLevel="h1" />;
}
