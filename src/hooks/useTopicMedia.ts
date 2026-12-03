import { useEffect, useState } from 'react';
import { fetchBooks } from '../services/openLibrary';
import { fetchMetObjects } from '../services/metMuseum';
import { fetchCommonsImages } from '../services/commons';
import type { Book, MediaImage, MuseumObject } from '../types/content';

interface TopicMediaState {
  images: MediaImage[];
  objects: MuseumObject[];
  books: Book[];
  loading: boolean;
}

const EMPTY: TopicMediaState = { images: [], objects: [], books: [], loading: true };

/**
 * Images from Wikimedia Commons, objects from The Met and books from Open Library for one term.
 * Each source is independent: if one fails, the others still show.
 * The term should be English, because The Met and Open Library search in English.
 */
export function useTopicMedia(term: string | null): TopicMediaState {
  const [state, setState] = useState<TopicMediaState>(EMPTY);

  useEffect(() => {
    if (!term) {
      setState({ images: [], objects: [], books: [], loading: false });
      return;
    }

    let cancelled = false;
    setState(EMPTY);

    Promise.allSettled([fetchCommonsImages(term), fetchMetObjects(term), fetchBooks(term)]).then(
      ([images, objects, books]) => {
        if (cancelled) return;
        setState({
          images: images.status === 'fulfilled' ? images.value : [],
          objects: objects.status === 'fulfilled' ? objects.value : [],
          books: books.status === 'fulfilled' ? books.value : [],
          loading: false,
        });
      }
    );

    return () => {
      cancelled = true;
    };
  }, [term]);

  return state;
}
