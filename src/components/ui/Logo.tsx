import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        'flex items-center whitespace-nowrap bg-lime px-3 text-xs font-bold text-black sm:px-[18px] sm:text-[13px]',
        className,
      )}
    >
      &lt;/&gt; {profile.handle}
    </a>
  )
}
