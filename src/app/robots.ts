import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  return env.allowIndexing()
    ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${env.siteUrl()}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
