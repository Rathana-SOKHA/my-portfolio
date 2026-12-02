import { Logo } from '@/components/ui/Logo'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { useTranslation } from '@/hooks/useTranslation'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="flex min-h-[50px] items-stretch">
      <Logo className="border-r-3 border-line" />
      <p className="grid flex-1 place-items-center p-2.5 text-center text-[11px] font-bold">
        {t.footer.rights}
      </p>
      <SocialLinks size="sm" limit={3} className="items-center border-l-3 border-line px-3.5" />
    </footer>
  )
}
