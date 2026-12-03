// Importerer React hooks
import { useEffect, useRef } from 'react';
// Importerer translate-funktion fra locales
import { translate } from '../locales';
// Importerer TranslationKey type
import type { TranslationKey } from '../locales/da';
// Importerer settings hook for at få aktuel sprog
import { useSettings } from './useSettings';

/** Hook til oversættelse - returnerer en funktion der oversætter nøgler til valgte sprog */
export function useT() {
  const { lang } = useSettings();
  // Bruger useRef til at holde translate-funktionen - undgår initializer-problemer med useState
  const tRef = useRef<(key: TranslationKey, vars?: Record<string, string | number>) => string>(
    (key: TranslationKey) => key
  );

  // Opdaterer translate-funktion når sprog ændres
  useEffect(() => {
    tRef.current = (key: TranslationKey, vars?: Record<string, string | number>) =>
      translate(lang, key, vars);
  }, [lang]);

  return tRef.current;
}
