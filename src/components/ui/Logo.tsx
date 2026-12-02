import profileImage from '@/assets/profile.jpg'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        'flex items-center gap-2 whitespace-nowrap bg-lime px-3 text-xs font-bold text-black sm:px-[18px] sm:text-[13px]',
        className,
      )}
    >
      <img
        src={profileImage}
        alt=""
        width={32}
        height={32}
        className="size-8 border-2 border-black object-cover object-[center_12%]"
      />
      {profile.handle}
    </a>
  )
}
