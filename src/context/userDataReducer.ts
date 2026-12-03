// Importerer typer fra content types
import type { ItemKind, ItemRef, Lang } from '../types/content';

// Interface for en samling af begivenheder/personer
export interface Collection {
  id: string;
  name: string;
  description: string;
  items: ItemRef[];
  createdAt: string;
}

// Interface for en bedømmelse (rating)
export interface RatingEntry {
  value: number;
  item: ItemRef;
}

// Interface for brugerdata-state
export interface UserDataState {
  favorites: ItemRef[];
  /** Keyed by itemKey(). The item is stored too, so the ratings page can show titles. */
  ratings: Record<string, RatingEntry>;
  collections: Collection[];
}

// Union-type for alle mulige actions i reducer
export type UserDataAction =
  | { type: 'toggleFavorite'; item: ItemRef }
  | { type: 'setRating'; item: ItemRef; value: number | null }
  | { type: 'createCollection'; id: string; name: string; description: string; createdAt: string }
  | { type: 'updateCollection'; id: string; name: string; description: string }
  | { type: 'deleteCollection'; id: string }
  | { type: 'addToCollection'; id: string; item: ItemRef }
  | { type: 'removeFromCollection'; id: string; key: string };

// Tom initial state
export const EMPTY_USER_DATA: UserDataState = { favorites: [], ratings: {}, collections: [] };

// Konstant for min og max rating
export const MIN_RATING = 1;
export const MAX_RATING = 5;

// Genererer en unik nøgle for et item baseret på kind, lang og title
export function itemKey(item: Pick<ItemRef, 'kind' | 'lang' | 'title'>): string {
  return `${item.kind}:${item.lang}:${item.title}`;
}

// Reducer-funktion der håndterer alle brugerdata-actions
export function userDataReducer(state: UserDataState, action: UserDataAction): UserDataState {
  switch (action.type) {
    // Toggler favorit-status for et item
    case 'toggleFavorite': {
      const key = itemKey(action.item);
      const isFavorite = state.favorites.some(favorite => itemKey(favorite) === key);
      return {
        ...state,
        favorites: isFavorite
          ? state.favorites.filter(favorite => itemKey(favorite) !== key)
          : [action.item, ...state.favorites],
      };
    }

    // Sætter eller fjerner en bedømmelse for et item
    case 'setRating': {
      const key = itemKey(action.item);
      const ratings = { ...state.ratings };
      if (action.value === null) {
        delete ratings[key];
      } else {
        const value = Math.min(MAX_RATING, Math.max(MIN_RATING, Math.round(action.value)));
        ratings[key] = { value, item: action.item };
      }
      return { ...state, ratings };
    }

    // Opretter en ny samling
    case 'createCollection': {
      const name = action.name.trim();
      if (!name) {
        return state;
      }
      return {
        ...state,
        collections: [
          ...state.collections,
          {
            id: action.id,
            name,
            description: action.description.trim(),
            items: [],
            createdAt: action.createdAt,
          },
        ],
      };
    }

    // Opdaterer en eksisterende samling
    case 'updateCollection': {
      const name = action.name.trim();
      if (!name) {
        return state;
      }
      return {
        ...state,
        collections: state.collections.map(collection =>
          collection.id === action.id
            ? { ...collection, name, description: action.description.trim() }
            : collection
        ),
      };
    }

    // Sletter en samling
    case 'deleteCollection':
      return {
        ...state,
        collections: state.collections.filter(collection => collection.id !== action.id),
      };

    // Tilføjer et item til en samling
    case 'addToCollection': {
      const key = itemKey(action.item);
      return {
        ...state,
        collections: state.collections.map(collection => {
          if (collection.id !== action.id) return collection;
          if (collection.items.some(item => itemKey(item) === key)) return collection;
          return { ...collection, items: [...collection.items, action.item] };
        }),
      };
    }

    // Fjerner et item fra en samling
    case 'removeFromCollection':
      return {
        ...state,
        collections: state.collections.map(collection =>
          collection.id === action.id
            ? {
                ...collection,
                items: collection.items.filter(item => itemKey(item) !== action.key),
              }
            : collection
        ),
      };

    default:
      return state;
  }
}

// Type guard til at tjekke om en værdi er et objekt
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Type guard til at tjekke om en værdi er et ItemRef
function isItemRef(value: unknown): value is ItemRef {
  if (!isObject(value)) return false;
  const kind: ItemKind | unknown = value.kind;
  const lang: Lang | unknown = value.lang;
  return (
    (kind === 'event' || kind === 'person') &&
    (lang === 'da' || lang === 'en') &&
    typeof value.title === 'string' &&
    typeof value.displayTitle === 'string' &&
    (value.year === undefined || typeof value.year === 'number')
  );
}

/** Validerer data læst fra localStorage. Alt som er malformed droppes i stedet for at crashe appen. */
export function sanitizeUserData(raw: unknown): UserDataState {
  if (!isObject(raw)) {
    return EMPTY_USER_DATA;
  }

  const favorites = Array.isArray(raw.favorites) ? raw.favorites.filter(isItemRef) : [];

  const ratings: Record<string, RatingEntry> = {};
  if (isObject(raw.ratings)) {
    for (const [key, entry] of Object.entries(raw.ratings)) {
      if (isObject(entry) && typeof entry.value === 'number' && isItemRef(entry.item)) {
        ratings[key] = { value: entry.value, item: entry.item };
      }
    }
  }

  const collections: Collection[] = [];
  if (Array.isArray(raw.collections)) {
    for (const entry of raw.collections) {
      if (
        isObject(entry) &&
        typeof entry.id === 'string' &&
        typeof entry.name === 'string' &&
        typeof entry.description === 'string' &&
        typeof entry.createdAt === 'string' &&
        Array.isArray(entry.items)
      ) {
        collections.push({
          id: entry.id,
          name: entry.name,
          description: entry.description,
          createdAt: entry.createdAt,
          items: entry.items.filter(isItemRef),
        });
      }
    }
  }

  return { favorites, ratings, collections };
}
