// Importerer React hooks og context-funktionalitet
import { createContext, useEffect, useState, type ReactNode } from 'react';
// Importerer styled-components ThemeProvider til theming
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
// Importerer tema-definitioner og ThemeMode-type
import { themes, type ThemeMode } from '../styles/theme';

// Interface for tema-context værdier
export interface ThemeContextValue {
  mode: ThemeMode; // Aktuelt tema (light, dark, retro)
  setMode: (mode: ThemeMode) => void; // Funktion til at skifte tema
}

// Opretter context med undefined som default værdi
export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// Nøgle til localStorage gemning af tema
const STORAGE_KEY = 'tidsrejsen-theme';

// Henter initialt tema fra localStorage eller returnerer 'retro' som default
function getInitialMode(): ThemeMode {
  const stored = localStorage.getItem(STORAGE_KEY);
  // Tjekker om gemte værdi er gyldig
  if (stored === 'light' || stored === 'dark' || stored === 'retro') {
    return stored;
  }
  return 'retro'; // Default tema
}

// Provider-komponent der wrapper appen og giver adgang til tema-context
export function ThemeContextProvider({ children }: { children: ReactNode }) {
  // State for aktuelle tema, initialiseret fra localStorage
  const [mode, setModeState] = useState<ThemeMode>(getInitialMode);
  // State for context-værdi (erstatning for useMemo)
  const [value, setValue] = useState<ThemeContextValue>({ mode, setMode: () => {} });

  // Funktion til at opdatere tema og gemme i localStorage
  const setMode = (next: ThemeMode) => {
    setModeState(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  // Opdaterer context-værdi når mode ændres (erstatning for useMemo)
  useEffect(() => {
    setValue({ mode, setMode });
  }, [mode]);

  return (
    // Provider gør tema tilgængeligt for alle child-komponenter
    <ThemeContext.Provider value={value}>
      {/* StyledThemeProvider anvender det valgte tema på styled-components */}
      <StyledThemeProvider theme={themes[mode]}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
}
