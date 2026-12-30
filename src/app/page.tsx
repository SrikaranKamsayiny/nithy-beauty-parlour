import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { ReviewCards } from "@/components/review-cards";
import { TreatmentList } from "@/components/treatment-list";
import { Accent, ButtonLink, Photo } from "@/components/ui";
import { bridalSlug, getGallery, getReviews, getServices, getSiteSettings, getTreatments } from "@/lib/api/catalogue";

export default async function HomePage() {
  const [services, treatments, photos, reviews, settings] = await Promise.all([
    getServices(), getTreatments(), getGallery(), getReviews(), getSiteSettings(),
  ]);
  const bridal = services.find(({ slug }) => slug === bridalSlug);
  const others = services.filter(({ slug }) => slug !== bridalSlug);
  const bridalTreatments = treatments.filter(({ serviceSlug }) => serviceSlug === bridalSlug);

  return (
    <>
      <section className="grid bg-sand md:min-h-[min(44rem,calc(100svh-7rem))] md:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 md:px-10 lg:pl-[max(2.5rem,calc((100vw-78rem)/2+2.5rem))]">
          <h1 className="text-6xl leading-[0.95] lg:text-8xl">Look like yourself, <Accent>beautifully</Accent></h1>
          <p className="mt-7 max-w-md text-lg text-muted">
            Bridal dressing, birthday makeup, hairstyles and eyebrow threading, done with care for the day you have in mind.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Book an appointment</ButtonLink>
            <ButtonLink href="/gallery" look="outline">See our work</ButtonLink>
          </div>
        </div>
        <Photo
          path="/photos/hair-bride.webp" alt="Hairdresser pinning up a bride’s hair" priority
          sizes="(min-width: 768px) 50vw, 100vw" className="aspect-4/3 md:aspect-auto"
        />
      </section>

      {bridal && (
        <section className="page-width py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
            <div>
              <h2 className="text-5xl leading-none md:text-6xl">Every day of <Accent>your wedding</Accent></h2>
              <p className="mt-5 text-lg text-muted">{bridal.shortDescription}</p>
              <Photo path={bridal.imagePath} alt={bridal.imageAlt} sizes="(min-width: 768px) 40vw, 100vw" className="mt-8 aspect-4/5" />
            </div>
            <div className="self-end">
              <TreatmentList treatments={bridalTreatments.slice(0, 5)} headingLevel="h3" />
              <div className="mt-8"><ButtonLink href="/bridal" look="outline">More about bridal</ButtonLink></div>
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="on-dark py-20 md:py-28">
          <div className="page-width">
            <h2 className="text-5xl leading-none md:text-6xl">Our <em className="text-petal">services</em></h2>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {others.map(({ slug, name, shortDescription, imagePath, imageAlt }) => (
                <li key={slug} className="group relative">
                  <Photo path={imagePath} alt={imageAlt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-4/5" />
                  <h3 className="mt-5 text-3xl">
                    <Link href={`/services/${slug}`} className="underline-offset-8 group-hover:underline after:absolute after:inset-0">{name}</Link>
                  </h3>
                  <p className="mt-2 opacity-85">{shortDescription}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12"><ButtonLink href="/services" look="light">All services and prices</ButtonLink></div>
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="page-width py-20 md:py-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-5xl leading-none md:text-6xl">From our <Accent>gallery</Accent></h2>
            <ButtonLink href="/gallery" look="outline">See all photos</ButtonLink>
          </div>
          <GalleryGrid photos={photos.slice(0, 8)} />
        </section>
      )}

      <AboutSection settings={settings} headingLevel="h2" />

      {reviews.items.length > 0 && (
        <section className="page-width pt-20 md:pt-28">
          <h2 className="mb-10 text-5xl leading-none md:text-6xl">Kind <Accent>words</Accent></h2>
          <ReviewCards reviews={reviews.items.slice(0, 3)} />
          <div className="mt-10"><ButtonLink href="/reviews" look="outline">Read all reviews</ButtonLink></div>
        </section>
      )}

      <section className="page-width py-20 text-center md:py-28">
        <h2 className="text-5xl leading-none md:text-6xl">Tell us <Accent>your date</Accent></h2>
        <p className="mx-auto mt-5 max-w-prose text-lg text-muted">Send us the day, the occasion and a photo of a look you like.</p>
        <div className="mt-8"><ButtonLink href="/contact">Contact us</ButtonLink></div>
      </section>
    </>
  );
}
