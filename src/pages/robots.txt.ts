import { SITE } from '../data/site.js';
export function GET() {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /contact/thanks/\n\nSitemap: ${SITE.url}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain' } });
}
