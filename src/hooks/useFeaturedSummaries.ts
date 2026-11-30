import { useMemo } from 'react'
import type { BilingualTitle } from '../types/content'
import { useSettings } from './useSettings'
import { useWikiSummaries } from './useWikiSummaries'

/** Picks the right language title from a bilingual list and loads its summary. */
export function useFeaturedSummaries(list: BilingualTitle[]) {
  const { lang } = useSettings()
  const titles = useMemo(() => list.map((entry) => entry[lang]), [list, lang])
  return useWikiSummaries(titles, lang)
}
