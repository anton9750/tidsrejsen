import { useEffect, useState } from 'react';
import { fetchWikiSummary, type WikiSummary } from '../services/wikipedia';
import type { Lang } from '../types/content';

interface UseWikiSummariesResult {
  items: WikiSummary[];
  loading: boolean;
}

/** Loads several Wikipedia summaries at once. Failed titles still appear, without an image. */
export function useWikiSummaries(titles: string[], lang: Lang): UseWikiSummariesResult {
  const [items, setItems] = useState<WikiSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    Promise.all(
      titles.map(title =>
        fetchWikiSummary(title, lang).catch((): WikiSummary => ({
          title,
          displayTitle: title,
          extract: '',
        }))
      )
    ).then(results => {
      if (!cancelled) {
        setItems(results);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [titles, lang]);

  return { items, loading };
}
