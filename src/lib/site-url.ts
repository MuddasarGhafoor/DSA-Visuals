/**
 * The site's public address, used by the sitemap and robots.txt.
 * On Vercel the production domain is picked up automatically; set NEXT_PUBLIC_SITE_URL to override it
 * (for example once a custom domain is connected).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://dsa-visuals-ten.vercel.app')
).replace(/\/$/, '');
