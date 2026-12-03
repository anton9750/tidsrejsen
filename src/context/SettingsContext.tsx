// Importerer React hooks og context-funktionalitet
import { createContext, useEffect, useState, type ReactNode } from 'react';
// Importerer storage-funktioner til læsning/skrivning til localStorage
import { readString, writeString } from '../lib/storage';
// Importerer sprog-type
import type { Lang } from '../types/content';

// Interface for indstillinger-context værdier
export interface SettingsContextValue {
  lang: Lang; // Aktuelt sprog (da eller en)
  setLang: (lang: Lang) => void; // Funktion til at skifte sprog
}

// Opretter context med undefined som default værdi
export const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

// Nøgle til localStorage gemning af sprog
const STORAGE_KEY = 'tidsrejsen-lang';

// Henter initialt sprog fra localStorage eller returnerer 'da' (dansk) som default
function getInitialLang(): Lang {
  const stored = readString(STORAGE_KEY);
  // Tjekker om gemte værdi er gyldigt sprog
  if (stored === 'da' || stored === 'en') {
    return stored;
  }
  return 'da'; // Default sprog: dansk
}

// Provider-komponent der wrapper appen og giver adgang til indstillinger-context
export function SettingsProvider({ children }: { children: ReactNode }) {
  // State for aktuel sprog, initialiseret fra localStorage
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  // State for context-værdi (erstatning for useMemo)
  const [value, setValue] = useState<SettingsContextValue>({ lang, setLang: () => {} });

  // Opdaterer HTML lang-attribut når sprog skifter (vigtigt for tilgængelighed/SEO)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Funktion til at opdatere sprog og gemme i localStorage
  const setLang = (next: Lang) => {
    setLangState(next);
    writeString(STORAGE_KEY, next);
  };

  // Opdaterer context-værdi når lang ændres (erstatning for useMemo)
  useEffect(() => {
    setValue({ lang, setLang });
  }, [lang]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
