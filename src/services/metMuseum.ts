import type { MuseumObject } from '../types/content';

interface MetObject {
  objectID: number;
  title?: string;
  objectDate?: string;
  artistDisplayName?: string;
  primaryImageSmall?: string;
  objectURL?: string;
}

/** The Met's collection API. Returns only objects that have an image, so the gallery looks good. */
export async function fetchMetObjects(term: string, limit = 6): Promise<MuseumObject[]> {
  const searchResponse = await fetch(
    `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(term)}`
  );
  if (!searchResponse.ok) {
    return [];
  }
  const ids = parseMetSearch(await searchResponse.json(), limit);

  const results = await Promise.allSettled(
    ids.map(async id => {
      const response = await fetch(
        `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
      );
      if (!response.ok) {
        throw new Error(`Met object ${id}: ${response.status}`);
      }
      return mapMetObject(await response.json());
    })
  );

  return results.flatMap(result =>
    result.status === 'fulfilled' && result.value ? [result.value] : []
  );
}

export function parseMetSearch(data: unknown, limit: number): number[] {
  const ids = (data as { objectIDs?: number[] | null })?.objectIDs;
  return Array.isArray(ids) ? ids.slice(0, limit) : [];
}

export function mapMetObject(raw: MetObject): MuseumObject | null {
  if (!raw.primaryImageSmall || !raw.title) {
    return null;
  }
  return {
    id: raw.objectID,
    title: raw.title,
    date: raw.objectDate || undefined,
    artist: raw.artistDisplayName || undefined,
    imageUrl: raw.primaryImageSmall,
    url: raw.objectURL ?? `https://www.metmuseum.org/art/collection/search/${raw.objectID}`,
  };
}
