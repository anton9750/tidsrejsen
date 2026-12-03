import type { MediaImage } from '../types/content';

interface CommonsPage {
  title: string;
  imageinfo?: { thumburl?: string; descriptionurl?: string }[];
}

const IMAGE_EXTENSION = /\.(jpe?g|png|webp)$/i;

/** Searches Wikimedia Commons for images matching a term (English titles work best). */
export async function fetchCommonsImages(term: string, limit = 8): Promise<MediaImage[]> {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: term,
    gsrnamespace: '6',
    gsrlimit: String(limit * 2),
    prop: 'imageinfo',
    iiprop: 'url',
    iiurlwidth: '640',
    format: 'json',
    origin: '*',
  });
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Commons: ${response.status}`);
  }
  const data = await response.json();
  return parseCommonsPages(data?.query?.pages ?? {}, limit);
}

export function parseCommonsPages(pages: Record<string, CommonsPage>, limit: number): MediaImage[] {
  return Object.values(pages)
    .filter(page => IMAGE_EXTENSION.test(page.title) && page.imageinfo?.[0]?.thumburl)
    .slice(0, limit)
    .map(page => ({
      thumbUrl: page.imageinfo![0].thumburl!,
      caption: page.title
        .replace(/^File:/, '')
        .replace(IMAGE_EXTENSION, '')
        .replace(/_/g, ' '),
      pageUrl:
        page.imageinfo![0].descriptionurl ??
        `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
    }));
}
