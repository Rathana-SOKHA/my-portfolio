import type { AnchorHTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

type Variant = 'default' | 'lime' | 'accent'
type Size = 'md' | 'sm'

const variants: Record<Variant, string> = {
  default: 'bg-paper text-ink',
  lime: 'bg-lime text-black',
  accent: 'bg-paper text-accent',
}

const sizes: Record<Size, string> = {
  md: 'px-[18px] py-3 text-xs',
  sm: 'px-3 py-1.5 text-[11px]',
}

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  size?: Size
}

/** Chunky bordered link-button with a hard shadow that "presses" on hover. */
export function Button({ variant = 'default', size = 'md', className, ...props }: ButtonProps) {
  return (
    <a
      {...props}
      className={cn(
        'inline-flex items-center gap-2 border-2 border-line font-bold uppercase shadow-hard transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-hard-sm',
        variants[variant],
        sizes[size],
        className,
      )}
    />
  )
}
