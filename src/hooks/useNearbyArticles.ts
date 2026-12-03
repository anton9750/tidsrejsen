import { useEffect, useState } from 'react';
import { fetchNearbyArticles } from '../services/wikipedia';
import type { LatLng, Lang, NearbyArticle } from '../types/content';

interface NearbyState {
  articles: NearbyArticle[];
  loading: boolean;
  error: boolean;
}

export function useNearbyArticles(point: LatLng | null, lang: Lang): NearbyState {
  const [state, setState] = useState<NearbyState>({ articles: [], loading: false, error: false });
  const lat = point?.lat;
  const lng = point?.lng;

  useEffect(() => {
    if (lat === undefined || lng === undefined) {
      setState({ articles: [], loading: false, error: false });
      return;
    }

    let cancelled = false;
    setState({ articles: [], loading: true, error: false });

    fetchNearbyArticles(lat, lng, lang)
      .then(articles => {
        if (!cancelled) setState({ articles, loading: false, error: false });
      })
      .catch(() => {
        if (!cancelled) setState({ articles: [], loading: false, error: true });
      });

    return () => {
      cancelled = true;
    };
  }, [lat, lng, lang]);

  return state;
}
