import { Flag } from '@/components/icons/Flag'
import { Logo } from '@/components/ui/Logo'
import { useSettings } from '@/context/SettingsContext'
import { useTranslation } from '@/hooks/useTranslation'

export function Navbar() {
  const { t } = useTranslation()
  const { theme, lang, toggleTheme, toggleLang } = useSettings()

  const links = [
    { href: '#top', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
  ]

  return (
    <nav className="sticky top-0 z-20 flex h-14 items-stretch border-b-3 border-line bg-paper">
      <Logo className="border-r-3 border-line" />

      <div className="flex flex-1 items-center justify-start gap-[26px] overflow-x-auto px-3 md:justify-center">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="whitespace-nowrap text-xs font-bold uppercase decoration-[3px] underline-offset-[5px] hover:underline"
          >
            {label}
          </a>
        ))}
      </div>

      {/* Shows the flag of the language you will switch to. */}
      <button
        type="button"
        onClick={toggleLang}
        aria-label={t.lang.switchTo}
        title={t.lang.switchTo}
        className="flex items-center border-l-3 border-line bg-lime px-3 hover:bg-paper sm:px-4"
      >
        <Flag country={lang === 'en' ? 'kh' : 'gb'} className="block h-5 w-[30px] outline outline-2 outline-black" />
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={theme === 'dark'}
        className="flex items-center gap-1.5 whitespace-nowrap border-l-3 border-line bg-paper px-3 text-xs font-bold uppercase text-ink hover:bg-lime hover:text-black sm:px-4"
      >
        {theme === 'dark' ? `☀ ${t.theme.light}` : `☾ ${t.theme.dark}`}
      </button>

      <a
        href="#contact"
        className="hidden items-center border-l-3 border-line bg-violet px-[22px] text-xs font-bold uppercase text-white sm:flex"
      >
        {t.nav.contact} →
      </a>
    </nav>
  )
}
