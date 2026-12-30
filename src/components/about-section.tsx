import { Accent, Photo } from "@/components/ui";
import type { SiteSettings } from "@/lib/api/catalogue";

/** Shown until the owner writes their own text in the admin area. It makes no claims about them. */
const placeholder = "We take time to understand the look you want, then choose makeup, hair and colours that suit your features and your outfit.";

export function AboutSection({ settings, headingLevel: Heading }: { settings: SiteSettings; headingLevel: "h1" | "h2" }) {
  return (
    <section className="bg-blush">
      <div className="page-width grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <Photo path="/photos/makeup-artist.webp" alt="Makeup artist holding a brush over open palettes" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-4/5" />
        <div>
          <Heading className="text-5xl leading-none md:text-6xl">About <Accent>us</Accent></Heading>
          <p className="mt-7 max-w-prose text-lg leading-relaxed whitespace-pre-line">{settings.about ?? placeholder}</p>
        </div>
      </div>
    </section>
  );
}
