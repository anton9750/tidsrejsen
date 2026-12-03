import type { TranslationKey } from '../locales/da';

export type Translate = (key: TranslationKey, vars?: Record<string, string | number>) => string;

/** 2025 -> "2025", -500 -> "500 f.Kr." (or "500 BC" in English). */
export function formatYear(year: number, t: Translate): string {
  return year < 0 ? t('year_bc', { n: Math.abs(year) }) : String(year);
}
