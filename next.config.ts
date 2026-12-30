import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  cacheLife: {
    // The API refreshes pages right after an edit. If that message is lost, they refresh after a minute.
    // If the API is down, the last good copy lasts up to a day.
    catalogue: { stale: 300, revalidate: 60, expire: 86400 },
  },
  turbopack: {
    // This folder is the whole project, wherever it is checked out.
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
