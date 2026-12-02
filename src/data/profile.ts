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
  github: { label: 'github.com/rathanasokha', href: 'https://github.com/Rathana-SOKHA/' },
  linkedin: { label: 'linkedin.com/in/rathanasokha', href: 'https://www.linkedin.com/in/rathana-sokha-61754b406/' },
}

/** Replace each `#` with your real profile URL. */
export const socialLinks: SocialLink[] = [
  { icon: 'github', label: 'GitHub', href: 'https://github.com/Rathana-SOKHA/' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/rathana-sokha-61754b406/' },
  { icon: 'telegram', label: 'Telegram', href: 'https://t.me/rathana_sokha' },
  { icon: 'mail', label: 'Email', href: `mailto:${profile.email}` },
]
