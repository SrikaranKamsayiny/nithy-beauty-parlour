import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { Accent, PageIntro } from "@/components/ui";
import { getGallery } from "@/lib/api/catalogue";

export const metadata: Metadata = { title: "Gallery", description: "Photos of our bridal, makeup and hair work.", alternates: { canonical: "/gallery" } };

export default async function GalleryPage() {
  const photos = await getGallery();
  return (
    <>
      <PageIntro title={<>Our <Accent>gallery</Accent></>}><p>Choose a photo to see it larger.</p></PageIntro>
      <div className="page-width pb-20 md:pb-28">
        {photos.length > 0 ? <GalleryGrid photos={photos} canFilter /> : <p className="text-lg">Our photos will appear here soon.</p>}
      </div>
    </>
  );
}
