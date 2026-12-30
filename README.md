# Nithy Bridal website

The public website of the beauty parlour, built with Next.js. It has no database of its own: services, prices, photos,
reviews and contact details come from the shared API in the separate `business-admin` project.
The owner edits all of them in the admin area there.

## Run it locally

You need Node.js 24.

1. Start the API. Follow the README in the `business-admin` project. It must answer at http://localhost:5080.
2. In this folder:

   ```
   nvm use 24.24.0
   npm ci
   copy .env.example .env.local
   npm run dev
   ```

3. Open http://localhost:3002.

Check changes with `npm run lint`, `npm run typecheck` and `npm run build`. The build loads content, so the API must be running.

## When the API changes

Copy `apps/api/openapi/v1.json` from `business-admin` to `openapi/v1.json`, run `npm run api:types`, and commit both files.

## Before launch

- Replace the sample photos, prices and text, then untick "sample content" on each item in the admin area.
  The "Sample website" bar disappears once no service is a sample.
- Write the About text and add the address in the admin area.
- Replace the two photos listed in [photo credits](docs/photo-credits.md) as part of the code.
- Complete the privacy notice.
- On the live site, set `API_URL`, `SITE_URL`, a long random `REFRESH_SECRET` and `ALLOW_INDEXING=true`.
  The API needs the same secret as `ParlourWebsite__RefreshSecret`, and this site's address as `ParlourWebsite__Url`.
