import { readFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const read = (path: string) => readFile(join(dist, path), 'utf8');

describe('delivery', () => {
  it('keeps the font subsets out of the render-blocking stylesheets', async () => {
    const html = await read('index.html');
    const blocking = [...html.matchAll(/<link rel="stylesheet" href="(\/_astro\/[^"]+)">(?!<\/noscript>)/g)].map(([, href]) => href);
    expect(blocking.length).toBeGreaterThan(0);
    for (const href of blocking) expect(await read(href)).not.toContain('@font-face');
    const deferred = html.match(/<link rel="stylesheet" href="(\/_astro\/fonts\.[^"]+\.css)" media="print" onload="this\.media='all'" data-deferred-fonts>/);
    expect(deferred).not.toBeNull();
    expect(html).toContain(`<noscript><link rel="stylesheet" href="${deferred![1]}"></noscript>`);
    const fonts = await read(deferred![1]);
    expect(fonts).toContain('font-display:swap');
    expect(fonts).not.toContain('data:');
    for (const family of ['Mochiy Pop One', 'Zen Maru Gothic', 'Fredoka']) expect(fonts).toContain(family);
  });

  it('lists every generated page in the sitemap and points crawlers to it', async () => {
    const sitemap = await read('sitemap.xml');
    const listed = new Set([...sitemap.matchAll(/<loc>https:\/\/phstarrion\.github\.io([^<]*)<\/loc>/g)].map(([, path]) => path));
    const pages: string[] = [];
    const walk = async (folder: string, base: string) => {
      for (const entry of await readdir(folder, { withFileTypes: true })) {
        if (entry.isDirectory()) await walk(join(folder, entry.name), `${base}${entry.name}/`);
        else if (entry.name === 'index.html') pages.push(base);
      }
    };
    await walk(dist, '/');
    const expected = pages.filter((path) => !path.startsWith('/d/') && path !== '/temp-downloads/');
    expect([...listed].sort()).toEqual(expected.sort());
    const robots = await read('robots.txt');
    expect(robots).toContain('Sitemap: https://phstarrion.github.io/sitemap.xml');
    expect(robots).toContain('Disallow: /d/');
  });

  it('describes the site as structured data on the home page only', async () => {
    const home = await read('index.html');
    const data = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
    expect(data['@type']).toBe('WebSite');
    expect(data.url).toBe('https://phstarrion.github.io/');
    expect(data.publisher.sameAs).toEqual(['https://x.com/phstarrion', 'https://suno.com/@phstarrion']);
    expect(await read('about/index.html')).not.toContain('application/ld+json');
  });
});
