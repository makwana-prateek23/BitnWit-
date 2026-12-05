const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bitnwit.com').replace(/\/+$/, '');

// Normalize bare apex bitnwit.com to primary www.bitnwit.com so canonicals,
// sitemap.xml, robots.txt, and JSON-LD never point to a 308-redirecting URL.
export const SITE_URL =
  rawSiteUrl === 'https://bitnwit.com' || rawSiteUrl === 'http://bitnwit.com'
    ? 'https://www.bitnwit.com'
    : rawSiteUrl;
