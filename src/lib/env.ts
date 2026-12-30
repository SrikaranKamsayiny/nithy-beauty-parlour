import "server-only";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}. See .env.example.`);
  return value;
}

export const env = {
  apiUrl: () => required("API_URL"),
  refreshSecret: () => process.env.REFRESH_SECRET,
  siteUrl: () => required("SITE_URL"),
  allowIndexing: () => process.env.ALLOW_INDEXING === "true",
};
