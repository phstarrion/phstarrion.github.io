import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Window } from 'happy-dom';
import { englishShortEpisodes, englishShortPhraseCount, englishShorts } from '../src/lib/english-shorts';

const load = (path: string) => {
  const window = new Window({ settings: { disableCSSFileLoading: true, disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true } });
  window.document.write(readFileSync(path, 'utf8').replace(/<script\b[^>]*\bsrc=[^>]*>[\s\S]*?<\/script>/gi, ''));
  return window.document;
};

describe('英語フレーズ会話ショート', () => {
  it('lists 40 numbered episodes with ten phrases each and no phrase used twice', () => {
    expect(englishShortEpisodes.map((episode) => episode.number)).toEqual(Array.from({ length: 40 }, (_, index) => index + 1));
    for (const episode of englishShortEpisodes) expect(episode.phrases, `第${episode.number}話`).toHaveLength(10);
    const phrases = englishShortEpisodes.flatMap((episode) => episode.phrases.map((phrase) => phrase.en.toLowerCase()));
    expect(new Set(phrases).size).toBe(phrases.length);
    expect(englishShortPhraseCount).toBe(400);
  });

  it('accepts only 11-character YouTube IDs and an https playlist URL', () => {
    for (const episode of englishShortEpisodes) {
      if (episode.youtubeId !== null) expect(episode.youtubeId, `第${episode.number}話`).toMatch(/^[A-Za-z0-9_-]{11}$/);
    }
    if (englishShorts.playlistUrl !== null) expect(englishShorts.playlistUrl).toMatch(/^https:\/\/(www\.)?youtube\.com\//);
  });

  it('renders every episode and publishes watch links only for uploaded episodes', () => {
    const page = load('dist/videos/english/index.html');
    expect(page.querySelectorAll('.episode')).toHaveLength(40);
    expect(page.querySelectorAll('.episode__phrases dt')).toHaveLength(400);
    const uploaded = englishShortEpisodes.filter((episode) => episode.youtubeId !== null);
    expect(page.querySelectorAll('a[href^="https://www.youtube.com/shorts/"]')).toHaveLength(uploaded.length);
    expect(page.querySelectorAll('[data-short-play]')).toHaveLength(uploaded.length);
    expect(page.querySelectorAll('.episode__pending')).toHaveLength(uploaded.length > 0 ? 40 - uploaded.length : 0);
    expect(page.querySelector('[data-short-continuous]') !== null).toBe(uploaded.length > 0);
    expect(page.querySelector('iframe')).toBeNull();
    if (englishShorts.playlistUrl === null) expect(page.querySelector('.eshorts__note')?.textContent).toContain('視聴リンクは準備中');
    else expect(page.querySelector(`a.button[href="${englishShorts.playlistUrl}"]`)).not.toBeNull();
  });

  it('is reachable from the videos page and listed in the sitemap', () => {
    expect(load('dist/videos/index.html').querySelector('a[href="/videos/english/"]')).not.toBeNull();
    expect(readFileSync('dist/sitemap.xml', 'utf8')).toContain('https://phstarrion.github.io/videos/english/');
  });
});
