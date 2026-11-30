import { useCallback } from 'react'
import { translate } from '../locales'
import type { TranslationKey } from '../locales/da'
import { useSettings } from './useSettings'

export function useT() {
  const { lang } = useSettings()
  return useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => translate(lang, key, vars),
    [lang],
  )
}
