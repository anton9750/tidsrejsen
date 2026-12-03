// Importerer React hooks og context-funktionalitet
import { createContext, useEffect, useReducer, useState, type ReactNode } from 'react';
// Importerer storage-funktioner til læsning/skrivning til localStorage
import { readJson, writeJson } from '../lib/storage';
// Importerer ItemRef type
import type { ItemRef } from '../types/content';
// Importerer reducer og relaterede typer/funktioner
import {
  itemKey,
  sanitizeUserData,
  userDataReducer,
  type Collection,
  type UserDataState,
} from './userDataReducer';

// Interface for brugerdata-context værdier
export interface UserDataContextValue {
  state: UserDataState;
  isFavorite: (item: ItemRef) => boolean;
  toggleFavorite: (item: ItemRef) => void;
  getRating: (item: ItemRef) => number | undefined;
  rate: (item: ItemRef, value: number | null) => void;
  createCollection: (name: string, description: string) => void;
  updateCollection: (id: string, name: string, description: string) => void;
  deleteCollection: (id: string) => void;
  addToCollection: (id: string, item: ItemRef) => void;
  removeFromCollection: (id: string, key: string) => void;
  getCollection: (id: string) => Collection | undefined;
}

// Opretter context med undefined som default værdi
export const UserDataContext = createContext<UserDataContextValue | undefined>(undefined);

/**
 * Favourites, ratings and collections. Stored in localStorage for now; the actions are the
 * same ones a Supabase-backed store would use, so only this provider needs to change later.
 */
const STORAGE_KEY = 'tidsrejsen-user-data';

function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function UserDataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(userDataReducer, undefined, () =>
    sanitizeUserData(readJson<unknown>(STORAGE_KEY, null))
  );

  useEffect(() => {
    writeJson(STORAGE_KEY, state);
  }, [state]);

  // State for context-værdi (erstatning for useMemo)
  const [value, setValue] = useState<UserDataContextValue>({
    state,
    isFavorite: () => false,
    toggleFavorite: () => {},
    getRating: () => undefined,
    rate: () => {},
    createCollection: () => {},
    updateCollection: () => {},
    deleteCollection: () => {},
    addToCollection: () => {},
    removeFromCollection: () => {},
    getCollection: () => undefined,
  });

  // Hjælpefunktion til at tjekke om item er favorit
  const isFavorite = (item: ItemRef) =>
    state.favorites.some(favorite => itemKey(favorite) === itemKey(item));

  // Opdaterer context-værdi når state ændres (erstatning for useMemo)
  useEffect(() => {
    setValue({
      state,
      isFavorite,
      toggleFavorite: item => dispatch({ type: 'toggleFavorite', item }),
      getRating: item => state.ratings[itemKey(item)]?.value,
      rate: (item, value) => dispatch({ type: 'setRating', item, value }),
      createCollection: (name, description) =>
        dispatch({
          type: 'createCollection',
          id: newId(),
          name,
          description,
          createdAt: new Date().toISOString(),
        }),
      updateCollection: (id, name, description) =>
        dispatch({ type: 'updateCollection', id, name, description }),
      deleteCollection: id => dispatch({ type: 'deleteCollection', id }),
      addToCollection: (id, item) => dispatch({ type: 'addToCollection', id, item }),
      removeFromCollection: (id, key) => dispatch({ type: 'removeFromCollection', id, key }),
      getCollection: id => state.collections.find(collection => collection.id === id),
    });
  }, [state]);

  return <UserDataContext.Provider value={value}>{children}</UserDataContext.Provider>;
}
