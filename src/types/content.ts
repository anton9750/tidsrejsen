export type Lang = 'da' | 'en';

export type Topic = 'politik' | 'krig' | 'videnskab' | 'opdagelse' | 'kultur';

export interface BilingualTitle {
  da: string;
  en: string;
}

/** A hand-picked historical event with coordinates, used by the timeline and the map. */
export interface CuratedEvent {
  id: string;
  year: number;
  topic: Topic;
  /** English country name, matches the REST Countries API and COUNTRY_NAMES */
  country: string;
  lat: number;
  lng: number;
  title: BilingualTitle;
}

export interface MediaImage {
  thumbUrl: string;
  caption: string;
  pageUrl: string;
}

export interface MuseumObject {
  id: number;
  title: string;
  date?: string;
  artist?: string;
  imageUrl: string;
  url: string;
}

export interface Book {
  key: string;
  title: string;
  authors: string[];
  year?: number;
  coverUrl?: string;
  url: string;
}

export interface CountryInfo {
  name: string;
  danishName?: string;
  flagUrl?: string;
  capital?: string;
  region?: string;
  population?: number;
}

export interface LatLng {
  lat: number;
  lng: number;
}

/** Shape returned by Wikipedia's geosearch: note "lon", not "lng". dist is in metres. */
export interface NearbyArticle {
  pageid: number;
  title: string;
  lat: number;
  lon: number;
  dist: number;
}

export type ItemKind = 'event' | 'person';

/** Reference to something the user can favourite, rate or put in a collection. */
export interface ItemRef {
  kind: ItemKind;
  lang: Lang;
  title: string;
  displayTitle: string;
  year?: number;
}
