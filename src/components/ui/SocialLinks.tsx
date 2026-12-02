import { SocialIcon } from '@/components/icons/SocialIcon'
import { socialLinks } from '@/data/profile'
import { cn } from '@/lib/cn'

interface SocialLinksProps {
  size?: 'md' | 'sm'
  /** Show only the first N links. */
  limit?: number
  className?: string
}

const boxes = { md: 'size-[38px]', sm: 'size-[30px]' }
const icons = { md: 'size-[18px]', sm: 'size-3.5' }

export function SocialLinks({ size = 'md', limit, className }: SocialLinksProps) {
  return (
    <div className={cn('flex gap-2.5', className)}>
      {socialLinks.slice(0, limit).map(({ icon, label, href }) => (
        <a
          key={icon}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={cn(
            'grid place-items-center border-2 border-line bg-paper text-ink shadow-hard-sm hover:bg-lime hover:text-black',
            boxes[size],
            size === 'md' && 'shadow-hard',
          )}
        >
          <SocialIcon name={icon} className={icons[size]} />
        </a>
      ))}
    </div>
  )
}
