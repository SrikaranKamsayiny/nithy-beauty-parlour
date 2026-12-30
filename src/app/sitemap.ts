import type { MetadataRoute } from "next";
import { bridalSlug, getServices } from "@/lib/api/catalogue";
import { env } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = (await getServices()).filter(({ slug }) => slug !== bridalSlug);
  return ["", "/bridal", "/services", "/gallery", "/about", "/contact", "/reviews", ...services.map(({ slug }) => `/services/${slug}`)]
    .map((path) => ({ url: `${env.siteUrl()}${path}` }));
}
