import { SkillCard } from '@/components/cards/SkillCard'
import { skillGroups } from '@/data/skills'
import { useTranslation } from '@/hooks/useTranslation'

export function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="grid border-b-3 border-line md:grid-cols-[240px_1fr]">
      <div className="flex flex-col justify-center gap-3 border-b-3 border-line bg-violet bg-grid-light px-6 py-[30px] text-white md:border-b-0 md:border-r-3">
        <h2 className="text-[30px]">{t.skills.title}</h2>
        <p className="text-xs">{t.skills.intro}</p>
      </div>
      <div className="grid gap-[22px] bg-surface bg-grid p-7 md:grid-cols-2">
        {skillGroups.map((group) => (
          <SkillCard key={group.id} group={group} title={t.skills.groups[group.id]} />
        ))}
      </div>
    </section>
  )
}
