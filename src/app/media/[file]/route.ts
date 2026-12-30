import { env } from "@/lib/env";

/** Passes uploaded photos through from the API, so they share the website's address and image resizing. */
export async function GET(_request: Request, { params }: RouteContext<"/media/[file]">) {
  const { file } = await params;
  if (!/^[0-9a-f]{32}\.webp$/.test(file)) return new Response(null, { status: 404 });

  const photo = await fetch(`${env.apiUrl()}/api/v1/media/${file}`, { signal: AbortSignal.timeout(10_000) });
  if (photo.status === 404) return new Response(null, { status: 404 });
  if (!photo.ok) return new Response(null, { status: 502 });
  return new Response(photo.body, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
