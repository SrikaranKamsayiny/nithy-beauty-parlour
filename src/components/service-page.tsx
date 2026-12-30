import type { ReactNode } from "react";
import { GalleryGrid } from "@/components/gallery-grid";
import { TreatmentList } from "@/components/treatment-list";
import { ButtonLink, Photo } from "@/components/ui";
import { getGallery, getTreatments, type ServiceDetails } from "@/lib/api/catalogue";

/** One service with its prices and photos. The bridal page uses it too, with its own heading. */
export async function ServicePage({ service, title }: { service: ServiceDetails; title?: ReactNode }) {
  const [allTreatments, allPhotos] = await Promise.all([getTreatments(), getGallery()]);
  const treatments = allTreatments.filter(({ serviceSlug }) => serviceSlug === service.slug);
  const photos = allPhotos.filter(({ serviceSlug }) => serviceSlug === service.slug);

  return (
    <>
      <div className="bg-sand">
        <div className="page-width grid items-center gap-10 py-14 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <h1 className="text-6xl leading-[0.95] lg:text-7xl">{title ?? service.name}</h1>
            <p className="mt-7 max-w-prose text-lg text-muted">{service.description}</p>
            {service.options.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-2">
                {service.options.map((option) => <li key={option} className="border border-muted px-4 py-1.5">{option}</li>)}
              </ul>
            )}
            <div className="mt-9"><ButtonLink href="/contact">Book an appointment</ButtonLink></div>
          </div>
          <Photo path={service.imagePath} alt={service.imageAlt} priority sizes="(min-width: 768px) 50vw, 100vw" className="aspect-4/5" />
        </div>
      </div>
      {treatments.length > 0 && (
        <section className="page-width pt-20">
          <h2 className="mb-8 text-5xl">Prices</h2>
          <TreatmentList treatments={treatments} headingLevel="h3" />
        </section>
      )}
      {photos.length > 0 && (
        <section className="page-width pt-20">
          <h2 className="mb-8 text-5xl">Photos</h2>
          <GalleryGrid photos={photos} />
        </section>
      )}
      <div className="h-20 md:h-28" />
    </>
  );
}
