import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import createClient from "openapi-fetch";
import { env } from "@/lib/env";
import type { components, paths } from "./schema";

type Schemas = components["schemas"];
export type Service = Schemas["ServiceSummary"];
export type ServiceDetails = Schemas["ServiceDetails"];
/** The API calls every priced item a product. Here they are treatments, like "Soft curls". */
export type Treatment = Schemas["ProductSummary"];
export type GalleryPhoto = Schemas["PublicGalleryPhoto"];
export type ReviewList = Schemas["ReviewList"];
export type SiteSettings = Schemas["SiteSettingsResponse"];

// The API sends these names to /api/refresh after an edit. They match WebsiteTags in the API.
export const cacheTags = {
  services: "services", products: "products", reviews: "reviews", siteSettings: "site-settings", gallery: "gallery",
};

/** The address of the service that has its own page. */
export const bridalSlug = "bridal";

const api = () =>
  createClient<paths>({
    baseUrl: env.apiUrl(),
    // The API serves two businesses. Without this it would answer with the furniture catalogue.
    headers: { "X-Business": "Parlour" },
    fetch: (request) => fetch(request, { signal: AbortSignal.timeout(10_000) }),
  });

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("catalogue");
  cacheTag(cacheTags.services);

  const { data, response } = await api().GET("/api/v1/services");
  if (!data) throw new Error(`Loading services failed with status ${response.status}`);
  return data;
}

/** Returns null when no published service has this address. */
export async function getService(slug: string): Promise<ServiceDetails | null> {
  "use cache";
  cacheLife("catalogue");
  cacheTag(cacheTags.services);

  const { data, response } = await api().GET("/api/v1/services/{slug}", { params: { path: { slug } } });
  if (response.status === 404) return null;
  if (!data) throw new Error(`Loading a service failed with status ${response.status}`);
  return data;
}

export async function getTreatments(): Promise<Treatment[]> {
  "use cache";
  cacheLife("catalogue");
  cacheTag(cacheTags.products);

  const { data, response } = await api().GET("/api/v1/products");
  if (!data) throw new Error(`Loading treatments failed with status ${response.status}`);
  return data;
}

export async function getGallery(): Promise<GalleryPhoto[]> {
  "use cache";
  cacheLife("catalogue");
  cacheTag(cacheTags.gallery);

  const { data, response } = await api().GET("/api/v1/gallery");
  if (!data) throw new Error(`Loading the gallery failed with status ${response.status}`);
  return data;
}

/** Only approved reviews, newest first. */
export async function getReviews(page = 1): Promise<ReviewList> {
  "use cache";
  cacheLife("catalogue");
  cacheTag(cacheTags.reviews);

  const { data, response } = await api().GET("/api/v1/reviews", { params: { query: { page } } });
  if (!data) throw new Error(`Loading reviews failed with status ${response.status}`);
  return data;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("catalogue");
  cacheTag(cacheTags.siteSettings);

  const { data, response } = await api().GET("/api/v1/site-settings");
  if (!data) throw new Error(`Loading site settings failed with status ${response.status}`);
  return data;
}

/** Sends a review for approval. Problems the visitor can fix come back as messages for each field. */
export async function submitReview(
  review: Schemas["SubmitReviewRequest"],
): Promise<{ status: "sent" | "busy" } | { status: "invalid"; errors: Record<string, string[]> }> {
  const { error, response } = await api().POST("/api/v1/reviews", { body: review });
  if (response.ok) return { status: "sent" };
  if (response.status === 429) return { status: "busy" };
  if (response.status === 400 && error && "errors" in error && error.errors) {
    return { status: "invalid", errors: error.errors };
  }
  throw new Error(`Sending a review failed with status ${response.status}`);
}
