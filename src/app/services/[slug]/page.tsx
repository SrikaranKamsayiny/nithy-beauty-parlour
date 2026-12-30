import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ServicePage } from "@/components/service-page";
import { bridalSlug, getService, getServices } from "@/lib/api/catalogue";

// Wait for the finished page, so an unknown address returns a real 404 to search engines.
export const ensureStatic = "navigation";
export const instant = false;

export async function generateStaticParams() {
  const services = (await getServices()).filter(({ slug }) => slug !== bridalSlug);
  // Next.js needs at least one entry. With no services, this one simply shows "not found".
  return services.length > 0 ? services.map(({ slug }) => ({ slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = await getService((await params).slug);
  if (!service) return { title: "Service not found" };
  return { title: service.name, description: service.shortDescription, alternates: { canonical: `/services/${service.slug}` } };
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (slug === bridalSlug) permanentRedirect("/bridal");
  const service = await getService(slug);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
