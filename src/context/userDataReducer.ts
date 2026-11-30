import type { ItemKind, ItemRef, Lang } from '../types/content'

export interface Collection {
  id: string
  name: string
  description: string
  items: ItemRef[]
  createdAt: string
}

export interface RatingEntry {
  value: number
  item: ItemRef
}

export interface UserDataState {
  favorites: ItemRef[]
  /** Keyed by itemKey(). The item is stored too, so the ratings page can show titles. */
  ratings: Record<string, RatingEntry>
  collections: Collection[]
}

export type UserDataAction =
  | { type: 'toggleFavorite'; item: ItemRef }
  | { type: 'setRating'; item: ItemRef; value: number | null }
  | { type: 'createCollection'; id: string; name: string; description: string; createdAt: string }
  | { type: 'updateCollection'; id: string; name: string; description: string }
  | { type: 'deleteCollection'; id: string }
  | { type: 'addToCollection'; id: string; item: ItemRef }
  | { type: 'removeFromCollection'; id: string; key: string }

export const EMPTY_USER_DATA: UserDataState = { favorites: [], ratings: {}, collections: [] }

export const MIN_RATING = 1
export const MAX_RATING = 5

export function itemKey(item: Pick<ItemRef, 'kind' | 'lang' | 'title'>): string {
  return `${item.kind}:${item.lang}:${item.title}`
}

export function userDataReducer(state: UserDataState, action: UserDataAction): UserDataState {
  switch (action.type) {
    case 'toggleFavorite': {
      const key = itemKey(action.item)
      const isFavorite = state.favorites.some((favorite) => itemKey(favorite) === key)
      return {
        ...state,
        favorites: isFavorite
          ? state.favorites.filter((favorite) => itemKey(favorite) !== key)
          : [action.item, ...state.favorites],
      }
    }

    case 'setRating': {
      const key = itemKey(action.item)
      const ratings = { ...state.ratings }
      if (action.value === null) {
        delete ratings[key]
      } else {
        const value = Math.min(MAX_RATING, Math.max(MIN_RATING, Math.round(action.value)))
        ratings[key] = { value, item: action.item }
      }
      return { ...state, ratings }
    }

    case 'createCollection': {
      const name = action.name.trim()
      if (!name) {
        return state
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
      }
    }

    case 'updateCollection': {
      const name = action.name.trim()
      if (!name) {
        return state
      }
      return {
        ...state,
        collections: state.collections.map((collection) =>
          collection.id === action.id
            ? { ...collection, name, description: action.description.trim() }
            : collection,
        ),
      }
    }

    case 'deleteCollection':
      return { ...state, collections: state.collections.filter((collection) => collection.id !== action.id) }

    case 'addToCollection': {
      const key = itemKey(action.item)
      return {
        ...state,
        collections: state.collections.map((collection) => {
          if (collection.id !== action.id) return collection
          if (collection.items.some((item) => itemKey(item) === key)) return collection
          return { ...collection, items: [...collection.items, action.item] }
        }),
      }
    }

    case 'removeFromCollection':
      return {
        ...state,
        collections: state.collections.map((collection) =>
          collection.id === action.id
            ? { ...collection, items: collection.items.filter((item) => itemKey(item) !== action.key) }
            : collection,
        ),
      }

    default:
      return state
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isItemRef(value: unknown): value is ItemRef {
  if (!isObject(value)) return false
  const kind: ItemKind | unknown = value.kind
  const lang: Lang | unknown = value.lang
  return (
    (kind === 'event' || kind === 'person') &&
    (lang === 'da' || lang === 'en') &&
    typeof value.title === 'string' &&
    typeof value.displayTitle === 'string' &&
    (value.year === undefined || typeof value.year === 'number')
  )
}

/** Validates data read from localStorage. Anything malformed is dropped rather than crashing the app. */
export function sanitizeUserData(raw: unknown): UserDataState {
  if (!isObject(raw)) {
    return EMPTY_USER_DATA
  }

  const favorites = Array.isArray(raw.favorites) ? raw.favorites.filter(isItemRef) : []

  const ratings: Record<string, RatingEntry> = {}
  if (isObject(raw.ratings)) {
    for (const [key, entry] of Object.entries(raw.ratings)) {
      if (isObject(entry) && typeof entry.value === 'number' && isItemRef(entry.item)) {
        ratings[key] = { value: entry.value, item: entry.item }
      }
    }
  }

  const collections: Collection[] = []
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
        })
      }
    }
  }

  return { favorites, ratings, collections }
}
