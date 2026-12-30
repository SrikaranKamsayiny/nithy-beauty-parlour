import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact-details";
import { Accent, PageIntro } from "@/components/ui";
import { getSiteSettings } from "@/lib/api/catalogue";

export const metadata: Metadata = { title: "Contact and booking", alternates: { canonical: "/contact" } };

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageIntro title={<>Book <Accent>your visit</Accent></>}>
        <p>Tell us the date, the time and which service you would like. For weddings, please write as early as you can.</p>
      </PageIntro>
      <div className="page-width pb-20 md:pb-28"><ContactDetails settings={settings} large /></div>
    </>
  );
}
