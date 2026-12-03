import { useEffect, useState } from 'react';
import { fetchCountry } from '../services/restCountries';
import { fetchWikiSummary, type WikiSummary } from '../services/wikipedia';
import type { CountryInfo, Lang } from '../types/content';

interface CountryState {
  country: CountryInfo | null;
  summary: WikiSummary | null;
  history: WikiSummary | null;
  notFound: boolean;
  loading: boolean;
  error: boolean;
}

const INITIAL: CountryState = {
  country: null,
  summary: null,
  history: null,
  notFound: false,
  loading: true,
  error: false,
};

/**
 * Country facts from REST Countries, plus the Wikipedia article and a "History of ..." article.
 * The article is fetched in the chosen language, with English as fallback.
 */
export function useCountry(name: string, lang: Lang): CountryState {
  const [state, setState] = useState<CountryState>(INITIAL);

  useEffect(() => {
    if (!name) {
      return;
    }

    let cancelled = false;
    setState(INITIAL);

    async function load() {
      try {
        const country = await fetchCountry(name);
        if (!country) {
          if (!cancelled) setState({ ...INITIAL, loading: false, notFound: true });
          return;
        }

        const localTitle = lang === 'da' && country.danishName ? country.danishName : country.name;
        const summary = await fetchWikiSummary(localTitle, lang).catch(() =>
          fetchWikiSummary(country.name, 'en').catch(() => null)
        );
        const history = await fetchWikiSummary(`History of ${country.name}`, 'en').catch(
          () => null
        );

        if (!cancelled) {
          setState({ country, summary, history, notFound: false, loading: false, error: false });
        }
      } catch {
        if (!cancelled) setState({ ...INITIAL, loading: false, error: true });
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [name, lang]);

  return state;
}
