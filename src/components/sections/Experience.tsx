import { TimelineColumn } from '@/components/cards/TimelineColumn'
import { Button } from '@/components/ui/Button'
import { education, experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { useTranslation } from '@/hooks/useTranslation'

export function Experience() {
  const { t } = useTranslation()

  return (
    <section id="experience" className="border-b-3 border-line">
      <div className="border-b-3 border-line bg-lime bg-grid-dark px-[30px] py-[22px] text-black">
        <h2 className="text-[clamp(20px,3vw,28px)]">{t.experience.title}</h2>
      </div>

      <div className="grid md:grid-cols-[1.25fr_1fr]">
        <TimelineColumn title={t.experience.experience} color="lime" entries={experience}>
          <Button variant="accent" size="sm" href={profile.resumeUrl}>
            {t.experience.resume} →
          </Button>
        </TimelineColumn>
        <TimelineColumn
          title={t.experience.education}
          color="violet"
          entries={education}
          className="border-t-3 border-line md:border-l-3 md:border-t-0"
        />
      </div>

      {/* Call to action */}
      <div className="relative flex flex-wrap items-center justify-between gap-[18px] overflow-hidden border-t-3 border-line bg-violet bg-grid-light px-[22px] pb-[90px] pt-[26px] text-white md:py-[30px] md:pl-[34px] md:pr-[120px]">
        <h2 className="max-w-[560px] text-[clamp(20px,3vw,30px)]">{t.experience.ctaTitle}</h2>
        <Button href="#contact">{t.experience.ctaButton} →</Button>
        <div
          aria-hidden="true"
          className="absolute -bottom-[18px] -right-[18px] size-[90px] bg-lime"
          style={{
            clipPath:
              'polygon(50% 0,60% 25%,85% 10%,75% 38%,100% 50%,75% 62%,85% 90%,60% 75%,50% 100%,40% 75%,15% 90%,25% 62%,0 50%,25% 38%,15% 10%,40% 25%)',
          }}
        />
      </div>
    </section>
  )
}
