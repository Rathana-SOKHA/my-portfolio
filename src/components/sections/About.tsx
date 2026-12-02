import { IdCard } from '@/components/cards/IdCard'
import { useTranslation } from '@/hooks/useTranslation'

const stats = [
  { key: 'years', bg: 'bg-lime text-black' },
  { key: 'projects', bg: 'bg-white text-black' },
  { key: 'users', bg: 'bg-violet text-white' },
] as const

export function About() {
  const { t } = useTranslation()

  const facts = [
    { label: t.about.location, value: t.about.locationValue },
    { label: t.about.language, value: t.about.languageValue },
    { label: t.about.focus, value: t.about.focusValue },
  ]

  return (
    <section id="about" className="border-b-3 border-line">
      <div className="grid items-center gap-[34px] bg-violet bg-grid-light px-[22px] py-[30px] md:grid-cols-[1fr_1.1fr] md:px-9 md:py-[42px]">
        <div className="flex justify-center py-3.5">
          <IdCard />
        </div>

        {/* "about.md" editor window */}
        <div className="border-3 border-black bg-white text-black shadow-ink-lg">
          <div className="flex items-center gap-[7px] border-b-3 border-black bg-lime px-3 py-[9px] text-xs font-bold">
            <i className="size-[11px] rounded-full border-2 border-black bg-white" />
            <i className="size-[11px] rounded-full border-2 border-black bg-white" />
            <i className="size-[11px] rounded-full border-2 border-black bg-white" />
            <span className="ml-2">about.md</span>
          </div>
          <div className="grid gap-3 px-[22px] py-5">
            <p>{t.about.bio1}</p>
            <p>{t.about.bio2}</p>
            <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t-3 border-dashed border-black pt-3.5">
              {facts.map(({ label, value }) => (
                <div key={label} className="contents">
                  <dt className="font-bold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <dt className="font-bold">{t.about.status}</dt>
              <dd>
                <span className="mr-2 inline-block size-2.5 rounded-full bg-violet" />
                {t.about.statusValue}
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div className="grid border-t-3 border-line md:grid-cols-3">
        {stats.map(({ key, bg }) => (
          <div
            key={key}
            className={`${bg} border-b-3 border-line px-6 py-[22px] text-[13px] font-bold last:border-b-0 md:border-b-0 md:border-r-3 md:last:border-r-0`}
          >
            <b className="mb-1.5 block font-display text-[clamp(32px,5vw,52px)] font-normal leading-none">
              {t.about.stats[key].value}
            </b>
            {t.about.stats[key].label}
          </div>
        ))}
      </div>
    </section>
  )
}
