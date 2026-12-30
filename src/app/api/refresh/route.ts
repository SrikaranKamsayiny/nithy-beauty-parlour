import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { cacheTags } from "@/lib/api/catalogue";
import { env } from "@/lib/env";

const knownTags = new Set(Object.values(cacheTags));
const hash = (text: string) => createHash("sha256").update(text).digest();

/** The API calls this after an edit, and when an offer starts or ends, to discard the affected pages. */
export async function POST(request: Request) {
  const secret = env.refreshSecret();
  const given = request.headers.get("authorization") ?? "";
  // Comparing hashes takes the same time however much of the secret is right.
  if (!secret || !timingSafeEqual(hash(given), hash(`Bearer ${secret}`))) return new Response(null, { status: 401 });

  const body: unknown = await request.json().catch(() => null);
  const tags = body && typeof body === "object" && "tags" in body && Array.isArray(body.tags) ? body.tags : [];
  for (const tag of tags) {
    if (knownTags.has(tag)) revalidateTag(tag, { expire: 0 });
  }
  return new Response(null, { status: 204 });
}
