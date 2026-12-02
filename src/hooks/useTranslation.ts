import { useSettings } from '@/context/SettingsContext'
import { dictionaries } from '@/i18n/ui'
import type { Localized } from '@/types'

/** `t` gives UI strings for the current language; `pick` resolves `{ en, km }` data fields. */
export function useTranslation() {
  const { lang } = useSettings()
  return { lang, t: dictionaries[lang], pick: (text: Localized) => text[lang] }
}
