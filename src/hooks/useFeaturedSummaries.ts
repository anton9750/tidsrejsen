// Importerer React hooks
import { useEffect, useState } from 'react';
// Importerer BilingualTitle type
import type { BilingualTitle } from '../types/content';
// Importerer settings hook for at få aktuel sprog
import { useSettings } from './useSettings';
// Importerer wiki summaries hook
import { useWikiSummaries } from './useWikiSummaries';

/** Vælger den rigtige sprogtitel fra en bilingual liste og indlæser dens summary. */
export function useFeaturedSummaries(list: BilingualTitle[]) {
  const { lang } = useSettings();
  // State for titler (erstatning for useMemo)
  const [titles, setTitles] = useState<string[]>([]);

  // Opdaterer titles når list eller lang ændres (erstatning for useMemo)
  useEffect(() => {
    setTitles(list.map(entry => entry[lang]));
  }, [list, lang]);

  return useWikiSummaries(titles, lang);
}
