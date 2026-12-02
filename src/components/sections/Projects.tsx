import { useMemo, useState } from 'react'

import { ProjectCard } from '@/components/cards/ProjectCard'
import { Button } from '@/components/ui/Button'
import { projects } from '@/data/projects'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'
import type { ProjectCategory } from '@/types'

type Filter = 'all' | ProjectCategory
const filters: Filter[] = ['all', 'frontend', 'fullstack', 'tools']

export function Projects() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(
    () => projects.filter((project) => filter === 'all' || project.category === filter),
    [filter],
  )

  const labelFor = (f: Filter) => (f === 'all' ? t.projects.all : t.projects.categories[f])

  return (
    <section id="projects" className="border-b-3 border-line px-[22px] pb-[30px] pt-[26px] md:px-[30px]">
      <h2 className="text-xl">{t.projects.title}</h2>

      <div className="mb-[22px] mt-3 flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.projects.title}>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                'border-2 border-line px-3 py-[5px] text-[11px] font-bold shadow-hard-sm',
                filter === f ? 'bg-violet text-white' : 'bg-paper text-ink',
              )}
            >
              {labelFor(f)}
            </button>
          ))}
        </div>
        <Button size="sm" href="#">
          {t.projects.viewAll} →
        </Button>
      </div>

      <div className="grid gap-[22px] sm:grid-cols-2 md:grid-cols-3" aria-live="polite">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
