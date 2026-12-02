import type { SocialIconName } from '@/types'

export interface SocialLink {
  icon: SocialIconName
  label: string
  href: string
}

export const profile = {
  name: 'Rathana Sohka',
  handle: 'Rathana Dev',
  email: 'rathanasokha26@gmail.com',
  phone: '+855 88 992 0309',
  phoneHref: 'tel:+855889920309',
  resumeUrl: '#',
  github: { label: 'github.com/rathanasokha', href: '#' },
  linkedin: { label: 'linkedin.com/in/rathanasokha', href: '#' },
}

/** Replace each `#` with your real profile URL. */
export const socialLinks: SocialLink[] = [
  { icon: 'github', label: 'GitHub', href: '#' },
  { icon: 'linkedin', label: 'LinkedIn', href: '#' },
  { icon: 'telegram', label: 'Telegram', href: '#' },
  { icon: 'mail', label: 'Email', href: `mailto:${profile.email}` },
]
