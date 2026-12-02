import { SocialIcon } from '@/components/icons/SocialIcon'
import type { SocialIconName } from '@/types'

interface IconLinkProps {
  href: string
  icon: SocialIconName
  label: string
}

/** Square icon button. Real URLs open in a new tab; `#` placeholders stay in the page. */
export function IconLink({ href, icon, label }: IconLinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="grid size-[34px] place-items-center border-2 border-line bg-paper text-ink shadow-hard-sm transition hover:translate-x-px hover:translate-y-px hover:bg-lime hover:text-black"
    >
      <SocialIcon name={icon} className="size-[17px]" />
    </a>
  )
}
