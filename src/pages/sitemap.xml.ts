import { ROUTES, ORIGINS, DESTINATIONS } from '../data/places.js';
import { SITE } from '../data/site.js';
export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const paths = [
    '/', '/flights/', '/flights-from/', '/flights-to/', '/guides/',
    ...ROUTES.map((r) => `/flights/${r.slug}/`),
    ...ORIGINS.map((o) => `/flights-from/${o.slug}/`),
    ...DESTINATIONS.map((d) => `/flights-to/${d.slug}/`),
    '/guides/flight-delay-compensation-uk261/', '/guides/when-to-book-cheap-flights/', '/guides/london-airports-compared/', '/guides/travel-esim/',
    '/about/', '/contact/', '/affiliate-disclosure/', '/privacy/', '/cookies/', '/terms/',
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
