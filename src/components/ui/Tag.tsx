import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

type Tone = 'default' | 'onLight'
type Size = 'sm' | 'xs'

const tones: Record<Tone, string> = {
  default: 'border-line bg-paper text-ink',
  onLight: 'border-black bg-white text-black',
}

const sizes: Record<Size, string> = { sm: 'text-[11px]', xs: 'text-[10px]' }

interface TagProps {
  children: ReactNode
  tone?: Tone
  size?: Size
}

export function Tag({ children, tone = 'default', size = 'sm' }: TagProps) {
  return (
    <span className={cn('inline-block border-2 px-2 py-px font-bold', tones[tone], sizes[size])}>
      {children}
    </span>
  )
}
