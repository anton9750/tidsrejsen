import { da, type TranslationKey } from './da';
import { en } from './en';
import type { Lang } from '../types/content';

export const translations: Record<Lang, Record<TranslationKey, string>> = { da, en };

/** Replaces {name} placeholders with the given values. */
export function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  );
}

export function translate(
  lang: Lang,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string {
  return interpolate(translations[lang][key], vars);
}
