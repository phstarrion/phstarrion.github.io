import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

/** Every public page, so search engines can find works that are only linked from filtered lists. */
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://phstarrion.github.io/');
  const [works, journal] = await Promise.all([getCollection('works'), getCollection('journal')]);
  const day = (date: Date) => date.toISOString().slice(0, 10);
  const pages: { path: string; lastmod?: string }[] = [
    ...['/', '/music/', '/works/', '/games/', '/videos/', '/videos/english/', '/characters/', '/journal/', '/about/', '/privacy/'].map((path) => ({ path })),
    ...works.map((work) => ({ path: `/works/${work.id}/`, lastmod: day(work.data.publishedAt) })),
    ...journal.map((entry) => ({ path: `/journal/${entry.id}/`, lastmod: day(entry.data.publishedAt) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(({ path, lastmod }) => `  <url><loc>${new URL(path, origin).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
