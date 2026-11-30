import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readString, writeString } from '../lib/storage'
import type { Lang } from '../types/content'

export interface SettingsContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const SettingsContext = createContext<SettingsContextValue | undefined>(undefined)

const STORAGE_KEY = 'tidsrejsen-lang'

function getInitialLang(): Lang {
  const stored = readString(STORAGE_KEY)
  if (stored === 'da' || stored === 'en') {
    return stored
  }
  return 'da'
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<SettingsContextValue>(
    () => ({
      lang,
      setLang: (next) => {
        setLangState(next)
        writeString(STORAGE_KEY, next)
      },
    }),
    [lang],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
