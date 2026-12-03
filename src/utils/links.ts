import type { ItemRef, Lang } from '../types/content';

export function isLang(value: string | undefined): value is Lang {
  return value === 'da' || value === 'en';
}

export function eventPath(lang: Lang, title: string): string {
  return `/begivenhed/${lang}/${encodeURIComponent(title)}`;
}

export function personPath(lang: Lang, title: string): string {
  return `/person/${lang}/${encodeURIComponent(title)}`;
}

export function countryPath(name: string): string {
  return `/land/${encodeURIComponent(name)}`;
}

export function itemPath(item: ItemRef): string {
  return item.kind === 'event'
    ? eventPath(item.lang, item.title)
    : personPath(item.lang, item.title);
}
