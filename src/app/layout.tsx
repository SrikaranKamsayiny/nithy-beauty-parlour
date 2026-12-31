import type { Metadata } from "next";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { getSiteSettings } from "@/lib/api/catalogue";
import { env } from "@/lib/env";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"] });
const mulish = Mulish({ variable: "--font-mulish", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const { businessName } = await getSiteSettings();
  return {
    metadataBase: new URL(env.siteUrl()),
    title: { default: `${businessName}: bridal, beauty, hair and sarees`, template: `%s | ${businessName}` },
    description: "Bridal makeovers, facials, waxing, threading, hair, mehandi, aari works, gel nails and saree draping.",
    openGraph: { type: "website", siteName: businessName },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${mulish.variable}`}>
      <body className="flex min-h-dvh flex-col"><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
