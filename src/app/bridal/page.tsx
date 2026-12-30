import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { Accent, ButtonLink, PageIntro } from "@/components/ui";
import { bridalSlug, getService } from "@/lib/api/catalogue";

export const metadata: Metadata = {
  title: "Bridal", description: "Bridal makeup, hair and dressing for every day of your wedding.", alternates: { canonical: "/bridal" },
};

export default async function BridalPage() {
  const service = await getService(bridalSlug);
  if (service) return <ServicePage service={service} title={<>Made for <Accent>your wedding</Accent></>} />;

  // The owner hid the service or changed its address in the admin area.
  return (
    <>
      <PageIntro title="Bridal"><p>Ask us about makeup, hair and dressing for your wedding.</p></PageIntro>
      <div className="page-width pb-20"><ButtonLink href="/contact">Contact us</ButtonLink></div>
    </>
  );
}
