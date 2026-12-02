import type { SocialIconName } from '@/types'

export interface SocialLink {
  icon: SocialIconName
  label: string
  href: string
}

export const profile = {
  name: 'Joshua Lapitan',
  handle: 'JOSHUA DEV',
  email: 'joshua@example.com',
  phone: '+63 917 000 0000',
  phoneHref: 'tel:+639170000000',
  resumeUrl: '#',
  github: { label: 'github.com/joshuadev', href: '#' },
  linkedin: { label: 'linkedin.com/in/joshuadev', href: '#' },
}

/** Replace each `#` with your real profile URL. */
export const socialLinks: SocialLink[] = [
  { icon: 'github', label: 'GitHub', href: '#' },
  { icon: 'linkedin', label: 'LinkedIn', href: '#' },
  { icon: 'telegram', label: 'Telegram', href: '#' },
  { icon: 'mail', label: 'Email', href: `mailto:${profile.email}` },
]
