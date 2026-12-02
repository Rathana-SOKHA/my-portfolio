import { useEffect, useState } from 'react'

import { Flag } from '@/components/icons/Flag'
import { Logo } from '@/components/ui/Logo'
import { useSettings } from '@/context/SettingsContext'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'

const sectionIds = ['top', 'about', 'skills', 'projects', 'experience', 'contact'] as const
type SectionId = (typeof sectionIds)[number]

export function Navbar() {
  const { t } = useTranslation()
  const { theme, lang, toggleTheme, toggleLang } = useSettings()
  const [activeSection, setActiveSection] = useState<SectionId>('top')

  const links = [
    { href: '#top', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const firstVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        const sectionId = sectionIds.find((id) => id === firstVisible?.target.id)

        if (sectionId) setActiveSection(sectionId)
      },
      { rootMargin: '-64px 0px -75% 0px' },
    )

    sectionIds.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="sticky top-0 z-20 flex h-14 items-stretch border-b-3 border-line bg-paper">
      <Logo className="border-r-3 border-line" />

      <div className="flex flex-1 items-center justify-start gap-[26px] overflow-x-auto px-3 md:justify-center">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            aria-current={activeSection === href.slice(1) ? 'location' : undefined}
            className={cn(
              'flex h-full items-center whitespace-nowrap px-2 text-xs font-bold uppercase decoration-[3px] underline-offset-[5px] hover:underline',
              activeSection === href.slice(1) && 'text-accent',
            )}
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
        aria-current={activeSection === 'contact' ? 'location' : undefined}
        className="hidden items-center border-l-3 border-line bg-violet px-[22px] text-xs font-bold uppercase text-white sm:flex"
      >
        {t.nav.contact} →
      </a>
    </nav>
  )
}
