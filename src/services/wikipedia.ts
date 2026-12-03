import type { Lang, NearbyArticle } from '../types/content';

export interface WikiSummary {
  title: string;
  displayTitle: string;
  extract: string;
  thumbnailUrl?: string;
}

export async function fetchWikiSummary(title: string, lang: Lang = 'da'): Promise<WikiSummary> {
  const response = await fetch(
    `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
  );
  if (!response.ok) {
    throw new Error(`Wikipedia: ${response.status} for "${title}"`);
  }
  const data = await response.json();
  return parseWikiSummary(title, data);
}

export function parseWikiSummary(
  title: string,
  data: {
    title?: string;
    extract?: string;
    thumbnail?: { source?: string };
  }
): WikiSummary {
  return {
    title: title.replace(/_/g, ' '),
    displayTitle: (data.title ?? title).replace(/_/g, ' '),
    extract: data.extract ?? '',
    thumbnailUrl: data.thumbnail?.source,
  };
}

export async function fetchWikiSuggestions(query: string, lang: Lang = 'da'): Promise<string[]> {
  const params = new URLSearchParams({
    action: 'opensearch',
    search: query,
    limit: '8',
    namespace: '0',
    format: 'json',
    origin: '*',
  });
  const response = await fetch(`https://${lang}.wikipedia.org/w/api.php?${params.toString()}`);
  if (!response.ok) {
    return [];
  }
  const data: unknown = await response.json();
  return Array.isArray(data) && Array.isArray(data[1]) ? (data[1] as string[]) : [];
}

/** Wikipedia articles with coordinates near a point (max radius 10 km per the API). */
export async function fetchNearbyArticles(
  lat: number,
  lng: number,
  lang: Lang = 'da',
  limit = 15
): Promise<NearbyArticle[]> {
  const params = new URLSearchParams({
    action: 'query',
    list: 'geosearch',
    gscoord: `${lat}|${lng}`,
    gsradius: '10000',
    gslimit: String(limit),
    format: 'json',
    origin: '*',
  });
  const response = await fetch(`https://${lang}.wikipedia.org/w/api.php?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Wikipedia geosearch: ${response.status}`);
  }
  const data = await response.json();
  return parseNearbyArticles(data);
}

export function parseNearbyArticles(data: unknown): NearbyArticle[] {
  const list = (data as { query?: { geosearch?: NearbyArticle[] } })?.query?.geosearch;
  return Array.isArray(list)
    ? list.map(article => ({ ...article, title: article.title.replace(/_/g, ' ') }))
    : [];
}
