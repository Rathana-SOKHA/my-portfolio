import type { ReactNode } from 'react'

import { useTranslation } from '@/hooks/useTranslation'
import { brand } from '@/lib/brand'
import { cn } from '@/lib/cn'
import type { BrandColor, TimelineEntry } from '@/types'

interface TimelineColumnProps {
  title: string
  color: BrandColor
  entries: TimelineEntry[]
  className?: string
  children?: ReactNode
}

/** A titled vertical timeline (used for both experience and education). */
export function TimelineColumn({ title, color, entries, className, children }: TimelineColumnProps) {
  const { pick } = useTranslation()

  return (
    <div className={cn('px-[22px] py-6 md:px-8 md:py-7', className)}>
      <h3
        className={cn(
          'mb-[22px] inline-block border-3 border-line px-3 py-1 text-sm shadow-[3px_3px_0_var(--line)]',
          brand[color].bg,
        )}
      >
        {title}
      </h3>
      <ol>
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="relative pb-[26px] pl-8 before:absolute before:left-0 before:top-[5px] before:size-3.5 before:rounded-full before:bg-line after:absolute after:-bottom-1.5 after:left-1.5 after:top-5 after:w-0.5 after:bg-line last:after:hidden"
          >
            <h3 className="flex flex-wrap justify-between gap-x-2.5 text-[13px]">
              <span>
                {pick(entry.title)} • {pick(entry.organization)}
              </span>
              <small className="font-mono text-[11px] font-bold">{pick(entry.period)}</small>
            </h3>
            <p className="mt-1.5 text-xs">{pick(entry.description)}</p>
          </li>
        ))}
      </ol>
      {children}
    </div>
  )
}
