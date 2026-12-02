import { TechIcon } from '@/components/icons/TechIcon'
import { brand } from '@/lib/brand'
import { cn } from '@/lib/cn'
import type { SkillGroup } from '@/types'

interface SkillCardProps {
  group: SkillGroup
  title: string
}

export function SkillCard({ group, title }: SkillCardProps) {
  const color = brand[group.color]
  return (
    <article className="border-3 border-line bg-paper text-ink shadow-hard">
      <h3
        className={cn(
          'flex items-center justify-between border-b-3 border-line px-3.5 py-2.5 text-sm',
          color.bg,
        )}
      >
        {title}
        <small className="font-mono text-[11px] font-bold">{group.skills.length}</small>
      </h3>
      <ul className="flex flex-wrap gap-2 p-3.5">
        {group.skills.map(({ name, icon }) => (
          <li
            key={name}
            className={cn(
              'inline-flex items-center gap-[7px] border-2 border-line bg-paper px-2.5 py-[3px] text-xs font-bold shadow-hard-sm transition-colors',
              color.hoverBg,
            )}
          >
            <TechIcon name={icon} className="tech-icon size-4 flex-none" />
            {name}
          </li>
        ))}
      </ul>
    </article>
  )
}
