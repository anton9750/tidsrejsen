import { useEffect, useState } from 'react';
import { fetchWikiSummary, type WikiSummary } from '../services/wikipedia';
import type { Lang } from '../types/content';

interface UseWikiTopicResult {
  topic: WikiSummary | null;
  loading: boolean;
  error: boolean;
}

export function useWikiTopic(title: string | null, lang: Lang): UseWikiTopicResult {
  const [topic, setTopic] = useState<WikiSummary | null>(null);
  const [loading, setLoading] = useState(Boolean(title));
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!title) {
      setTopic(null);
      setLoading(false);
      setError(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(false);

    fetchWikiSummary(title, lang)
      .then(summary => {
        if (!cancelled) {
          setTopic(summary);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTopic(null);
          setError(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [title, lang]);

  return { topic, loading, error };
}
