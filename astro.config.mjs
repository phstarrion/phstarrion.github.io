import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

/**
 * Serve WebP derivatives (scripts/optimize-images.mjs) through `srcset` while every `src` keeps
 * pointing at the original artwork. No wrapper element is added, so layout selectors are unchanged
 * and browsers without WebP fall back to the original file.
 */
const responsiveArtwork = () => ({
  name: 'responsive-artwork',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const dist = fileURLToPath(dir);
      const pages = [];
      const walk = async (folder) => {
        for (const entry of await readdir(folder, { withFileTypes: true })) {
          const path = join(folder, entry.name);
          if (entry.isDirectory()) await walk(path);
          else if (entry.name.endsWith('.html')) pages.push(path);
        }
      };
      await walk(dist);
      const variants = (base) => [480, 800, 960, 1280, 1536]
        .filter((width) => existsSync(join(dist, 'images/opt', `${base}-${width}.webp`)))
        .map((width) => `/images/opt/${base}-${width}.webp ${width}w`);
      for (const page of pages) {
        const html = await readFile(page, 'utf8');
        const next = html.replace(/<img\b[^>]*>/g, (tag) => {
          if (/\ssrcset=/.test(tag)) return tag;
          const match = tag.match(/\ssrc="\/images\/([^"]+)\.(?:png|jpe?g)"/i);
          if (!match) return tag;
          const set = variants(match[1]);
          if (!set.length) return tag;
          const sizes = tag.match(/\sdata-sizes="([^"]+)"/)?.[1] ?? '(max-width: 767px) 92vw, (max-width: 1280px) 46vw, 560px';
          return tag.replace(/<img\b/, `<img srcset="${set.join(', ')}" sizes="${sizes}"`);
        });
        if (next !== html) await writeFile(page, next);
      }
    },
  },
});

/**
 * The self-hosted Japanese fonts ship one `@font-face` per unicode-range subset: about 490 rules
 * and roughly 135 KB gzipped. Bundled into the page stylesheet they block the first paint of every
 * page, although `font-display: swap` means text never waits for them. Move those rules into their
 * own stylesheet and load it without blocking; a `<noscript>` link keeps them without JavaScript.
 */
const deferredFonts = () => ({
  name: 'deferred-fonts',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const dist = fileURLToPath(dir);
      const assets = join(dist, '_astro');
      const moved = new Map();
      for (const name of await readdir(assets)) {
        if (!name.endsWith('.css')) continue;
        const css = await readFile(join(assets, name), 'utf8');
        const faces = css.match(/@font-face\{[^}]*\}/g) ?? [];
        if (faces.length < 50) continue;
        const fontFile = `fonts.${createHash('sha256').update(faces.join('')).digest('hex').slice(0, 10)}.css`;
        await writeFile(join(assets, fontFile), faces.join(''));
        await writeFile(join(assets, name), css.replace(/@font-face\{[^}]*\}/g, ''));
        moved.set(`/_astro/${name}`, `/_astro/${fontFile}`);
      }
      if (!moved.size) return;
      const walk = async (folder) => {
        for (const entry of await readdir(folder, { withFileTypes: true })) {
          const path = join(folder, entry.name);
          if (entry.isDirectory()) await walk(path);
          else if (entry.name.endsWith('.html')) {
            const html = await readFile(path, 'utf8');
            const fonts = [...moved].filter(([sheet]) => html.includes(`href="${sheet}"`)).map(([, font]) => font);
            if (!fonts.length || html.includes('data-deferred-fonts')) continue;
            const links = [...new Set(fonts)].map((href) =>
              `<link rel="stylesheet" href="${href}" media="print" onload="this.media='all'" data-deferred-fonts><noscript><link rel="stylesheet" href="${href}"></noscript>`).join('');
            await writeFile(path, html.replace('</head>', `${links}</head>`));
          }
        }
      };
      await walk(dist);
    },
  },
});

const headingTags = new Set(['h2', 'h3', 'h4', 'h5', 'h6']);

/**
 * Japanese headings otherwise produce non-ASCII slugs such as `#夜が明ける`, which are awkward to
 * share and unusable in tooling that assumes ASCII selectors. Number the headings instead so every
 * anchor stays stable and linkable.
 */
const asciiHeadingIds = () => (tree) => {
  let index = 0;

  const visit = (node) => {
    if (headingTags.has(node.tagName)) {
      index += 1;
      node.properties = { ...node.properties, id: `section-${index}`, tabIndex: -1 };
    }

    for (const child of node.children ?? []) {
      visit(child);
    }
  };

  visit(tree);
};

export default defineConfig({
  site: 'https://phstarrion.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [responsiveArtwork(), deferredFonts()],
  // Start fetching a page when its link is hovered, focused or touched, so navigation feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Keep every font subset as its own cacheable file instead of inlining small ones as data URIs.
  vite: { build: { assetsInlineLimit: 0 } },
  markdown: {
    rehypePlugins: [asciiHeadingIds],
  },
});
