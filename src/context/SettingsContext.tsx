import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { readStored, writeStored } from '@/lib/storage'
import type { Lang, Theme } from '@/types'

interface Settings {
  theme: Theme
  lang: Lang
  toggleTheme: () => void
  toggleLang: () => void
}

const THEMES: readonly Theme[] = ['dark', 'light']
const LANGS: readonly Lang[] = ['en', 'km']

const SettingsContext = createContext<Settings | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  // Dark (colourful) is the default theme.
  const [theme, setTheme] = useState<Theme>(() => readStored('theme', THEMES, 'dark'))
  const [lang, setLang] = useState<Lang>(() => readStored('lang', LANGS, 'en'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    writeStored('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    writeStored('lang', lang)
  }, [lang])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  const toggleLang = useCallback(() => setLang((l) => (l === 'en' ? 'km' : 'en')), [])

  const value = useMemo(
    () => ({ theme, lang, toggleTheme, toggleLang }),
    [theme, lang, toggleTheme, toggleLang],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings(): Settings {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings must be used inside <SettingsProvider>')
  return context
}
