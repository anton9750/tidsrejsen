import type { CuratedEvent, Topic } from '../types/content';

export const TOPICS: Topic[] = ['politik', 'krig', 'videnskab', 'opdagelse', 'kultur'];

export interface TimelineFilters {
  from: number | null;
  to: number | null;
  topic: Topic | null;
  country: string | null;
}

export const NO_FILTERS: TimelineFilters = { from: null, to: null, topic: null, country: null };

function parseYear(value: string | null): number | null {
  if (value === null || value.trim() === '') {
    return null;
  }
  const year = Number(value);
  return Number.isInteger(year) ? year : null;
}

function parseTopic(value: string | null): Topic | null {
  return TOPICS.find(topic => topic === value) ?? null;
}

/** Reads filters from the URL, so a filtered view can be shared as a link. */
export function parseFilters(params: URLSearchParams): TimelineFilters {
  return {
    from: parseYear(params.get('fra')),
    to: parseYear(params.get('til')),
    topic: parseTopic(params.get('emne')),
    country: params.get('land') || null,
  };
}

export function filtersToParams(filters: TimelineFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.from !== null) params.set('fra', String(filters.from));
  if (filters.to !== null) params.set('til', String(filters.to));
  if (filters.topic !== null) params.set('emne', filters.topic);
  if (filters.country !== null) params.set('land', filters.country);
  return params;
}

export function filterEvents(events: CuratedEvent[], filters: TimelineFilters): CuratedEvent[] {
  return events
    .filter(event => filters.from === null || event.year >= filters.from)
    .filter(event => filters.to === null || event.year <= filters.to)
    .filter(event => filters.topic === null || event.topic === filters.topic)
    .filter(event => filters.country === null || event.country === filters.country)
    .sort((a, b) => a.year - b.year);
}

export function uniqueCountries(events: CuratedEvent[]): string[] {
  return [...new Set(events.map(event => event.country))].sort();
}
