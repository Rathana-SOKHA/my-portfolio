import { SocialIcon } from '@/components/icons/SocialIcon'
import { cn } from '@/lib/cn'
import type { SocialIconName } from '@/types'

interface ContactLinkProps {
  href: string
  icon: SocialIconName
  label: string
  value: string
  /** Span both columns. */
  wide?: boolean
  /** Orange highlight (used for the primary contact method). */
  accent?: boolean
}

export function ContactLink({ href, icon, label, value, wide = false, accent = false }: ContactLinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'flex min-w-0 items-center gap-3.5 border-3 border-line px-4 py-3.5 shadow-hard transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-hard-sm',
        wide && 'sm:col-span-2',
        accent ? 'bg-violet text-white' : 'bg-paper text-ink',
      )}
    >
      <span className="grid size-11 flex-none place-items-center border-2 border-line bg-paper text-ink">
        <SocialIcon name={icon} className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <small className="block text-[11px] font-bold opacity-75">{label}</small>
        <b className="block truncate text-sm">{value}</b>
      </span>
      <span className="flex-none text-xs" aria-hidden="true">
        ▸
      </span>
    </a>
  )
}
