import { unifiedBrands } from '../data/brands/index';
import { articles, protocols, clientGuides, diagnostics } from '../data/archiveData';
import { knowledgeCategories, nativeKnowledgeArticles } from '../data/knowledge/index';

export function GET() {
  const site = 'https://jichangssr.vip';
  const lastmod = '2026-12-06';

  const staticPaths = [
    '/',
    '/recommend/',
    '/ranking/',
    '/airports/',
    '/plans/',
    '/pricing/2026-airport-tier-index/',
    '/compare/',
    '/articles/',
    '/knowledge/',
    '/faq/',
    '/about/',
    '/contact/',
    '/editorial-policy/',
    '/review-methodology/',
    '/disclosure/',
    '/privacy/',
    '/terms/',
    '/disclaimer/',
    '/sitemap/',
  ];

  const allPaths = Array.from(
    new Set([
      ...staticPaths,
      ...unifiedBrands.map((b) => `/airports/${b.slug}/`),
      ...articles.map((a) => `/articles/${a.slug}/`),
      ...protocols.map((p) => `/protocols/${p.slug}/`),
      ...clientGuides.map((c) => `/clients/${c.slug}/`),
      ...diagnostics.map((d) => `/diagnostics/${d.slug}/`),
      ...knowledgeCategories.map((cat) => `/knowledge/${cat.slug}/`),
      ...nativeKnowledgeArticles.map((k) => k.url),
    ])
  ).sort();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (p) => `  <url>
    <loc>${site}${p}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
