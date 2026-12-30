import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactDetails } from "@/components/contact-details";
import { SiteHeader } from "@/components/site-header";
import { getServices, getSiteSettings } from "@/lib/api/catalogue";
import { whatsAppUrl } from "@/lib/format";

/** Everything around a page: the header, the footer and the WhatsApp button. */
export async function SiteChrome({ children }: { children: ReactNode }) {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);

  return (
    <>
      <a href="#main" className="sr-only z-50 bg-ink px-4 py-3 text-ivory focus:not-sr-only focus:absolute focus:top-2 focus:left-2">
        Skip to main content
      </a>
      {services.some(({ isDemo }) => isDemo) && (
        <p className="bg-blush px-5 py-2 text-center text-sm">Sample website: the photos, prices and text are examples.</p>
      )}
      <SiteHeader businessName={settings.businessName} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <footer className="on-dark pt-16 pb-28">
        <div className="page-width grid gap-10 md:grid-cols-[2fr_1fr_2fr]">
          <p className="font-serif text-3xl">{settings.businessName}</p>
          <ul className="space-y-1">
            {[["/reviews", "Reviews"], ["/about", "About"], ["/privacy", "Privacy"]].map(([href, label]) => (
              <li key={href}><Link href={href} className="inline-block py-1.5 underline-offset-4 hover:underline">{label}</Link></li>
            ))}
          </ul>
          <ContactDetails settings={settings} />
        </div>
      </footer>
      {settings.whatsAppNumber && (
        <a
          href={whatsAppUrl(settings.whatsAppNumber, "Hello, I would like to book an appointment.")}
          className="fixed right-4 bottom-4 z-40 flex min-h-13 items-center gap-2 bg-rose px-5 font-semibold text-white shadow-lg ring-1 ring-ivory/60 hover:bg-ink"
        >
          <MessageCircleIcon aria-hidden className="size-5" />
          Book on WhatsApp
        </a>
      )}
    </>
  );
}
