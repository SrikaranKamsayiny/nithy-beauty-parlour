import type { Metadata } from "next";
import Link from "next/link";
import { TreatmentList } from "@/components/treatment-list";
import { Accent, PageIntro, Photo } from "@/components/ui";
import { bridalSlug, getServices, getTreatments } from "@/lib/api/catalogue";

export const metadata: Metadata = {
  title: "Services and prices",
  description: "Birthday makeup, hairstyles, eyebrow threading and bridal dressing, with prices.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [all, treatments] = await Promise.all([getServices(), getTreatments()]);
  // Bridal has its own page, so everyday services come first.
  const services = [...all.filter(({ slug }) => slug !== bridalSlug), ...all.filter(({ slug }) => slug === bridalSlug)];

  return (
    <>
      <PageIntro title={<>Services <Accent>and prices</Accent></>}>
        <p>If you can’t find what you need, ask us.</p>
      </PageIntro>
      <div className="page-width space-y-20 pb-20 md:pb-28">
        {services.length === 0 && <p>Our services will appear here soon.</p>}
        {services.map(({ slug, name, shortDescription, imagePath, imageAlt }) => (
          <section key={slug} className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
            <Photo path={imagePath} alt={imageAlt} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-4/3 self-start md:aspect-4/5" />
            <div>
              <h2 className="text-4xl md:text-5xl">
                <Link href={slug === bridalSlug ? "/bridal" : `/services/${slug}`} className="underline decoration-line decoration-1 underline-offset-8 hover:decoration-rose">
                  {name}
                </Link>
              </h2>
              <p className="mt-4 mb-7 text-lg text-muted">{shortDescription}</p>
              <TreatmentList treatments={treatments.filter(({ serviceSlug }) => serviceSlug === slug)} headingLevel="h3" />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
