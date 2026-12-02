import { projectArt } from '@/assets/projectArt'
import { IconLink } from '@/components/ui/IconLink'
import { Tag } from '@/components/ui/Tag'
import { useTranslation } from '@/hooks/useTranslation'
import { brand } from '@/lib/brand'
import { cn } from '@/lib/cn'
import type { Project } from '@/types'

export function ProjectCard({ project }: { project: Project }) {
  const { t, pick } = useTranslation()
  const hasLink = (href: string) => href.trim() !== '' && href.trim() !== '#'

  return (
    <article className="flex flex-col border-3 border-line bg-paper text-ink shadow-hard transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-hard-sm">
      <div className={cn('relative border-b-3 border-line p-2.5', brand[project.color].bg)}>
        <span
          className={cn(
            'absolute left-4 top-4 z-10 border-2 border-black px-2 py-0.5 text-[10px] font-bold uppercase shadow-hard-sm',
            brand[project.color].bg,
          )}
        >
          {t.projects.categories[project.category]}
        </span>
        <div className="h-40 overflow-hidden border-3 border-black bg-[#f6f1e3]">
          <img
            src={projectArt[project.id]}
            alt={`${project.title} project screenshot`}
            width={400}
            height={180}
            loading="lazy"
            className="block size-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1.5 text-[15px]">{project.title}</h3>
        <p className="mb-3 flex-1 text-xs">{pick(project.description)}</p>
        <div className="mb-3.5 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2.5">
          <a href="#" className="text-xs font-bold uppercase underline decoration-2 underline-offset-4">
            {t.projects.details} →
          </a>
          <div className="flex gap-2">
            {hasLink(project.githubUrl) ? (
              <IconLink
                href={project.githubUrl}
                icon="github"
                label={`${project.title} – ${t.projects.github}`}
              />
            ) : (
              <span className="inline-flex h-[34px] items-center border-2 border-line bg-paper px-2 text-[10px] font-bold uppercase shadow-hard-sm">
                {t.projects.private}
              </span>
            )}
            {hasLink(project.demoUrl) ? (
              <IconLink
                href={project.demoUrl}
                icon="external"
                label={`${project.title} – ${t.projects.demo}`}
              />
            ) : (
              <span className="inline-flex h-[34px] items-center border-2 border-line bg-paper px-2 text-[10px] font-bold uppercase shadow-hard-sm">
                {t.projects.private}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
