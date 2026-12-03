import type { CountryInfo } from '../types/content';

interface RestCountry {
  name: { common: string };
  flags?: { svg?: string; png?: string };
  capital?: string[];
  region?: string;
  population?: number;
  translations?: Record<string, { common: string }>;
}

/** Returns null when the country is unknown, so the UI can show a friendly message. */
export async function fetchCountry(name: string): Promise<CountryInfo | null> {
  const params = new URLSearchParams({
    fullText: 'true',
    fields: 'name,flags,capital,region,population,translations',
  });
  const response = await fetch(
    `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?${params.toString()}`
  );
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`REST Countries: ${response.status}`);
  }
  const data: RestCountry[] = await response.json();
  return data[0] ? mapRestCountry(data[0]) : null;
}

export function mapRestCountry(raw: RestCountry): CountryInfo {
  return {
    name: raw.name.common,
    danishName: raw.translations?.dan?.common,
    flagUrl: raw.flags?.svg ?? raw.flags?.png,
    capital: raw.capital?.[0],
    region: raw.region,
    population: raw.population,
  };
}
