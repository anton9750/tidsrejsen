import type { Lang } from '../types/content'

/** Danish and English display names for countries used in curated events. Keys are English names. */
export const COUNTRY_NAMES: Record<string, Record<Lang, string>> = {
  'United Kingdom': { da: 'Storbritannien', en: 'United Kingdom' },
  Turkey: { da: 'Tyrkiet', en: 'Turkey' },
  Bahamas: { da: 'Bahamas', en: 'Bahamas' },
  Denmark: { da: 'Danmark', en: 'Denmark' },
  France: { da: 'Frankrig', en: 'France' },
  'United States': { da: 'USA', en: 'United States' },
  Belgium: { da: 'Belgien', en: 'Belgium' },
  Russia: { da: 'Rusland', en: 'Russia' },
  Poland: { da: 'Polen', en: 'Poland' },
  India: { da: 'Indien', en: 'India' },
  Germany: { da: 'Tyskland', en: 'Germany' },
  Ukraine: { da: 'Ukraine', en: 'Ukraine' },
  Cuba: { da: 'Cuba', en: 'Cuba' },
  Japan: { da: 'Japan', en: 'Japan' },
  Italy: { da: 'Italien', en: 'Italy' },
  China: { da: 'Kina', en: 'China' },
  Egypt: { da: 'Egypten', en: 'Egypt' },
}

export function countryLabel(country: string, lang: Lang): string {
  return COUNTRY_NAMES[country]?.[lang] ?? country
}
