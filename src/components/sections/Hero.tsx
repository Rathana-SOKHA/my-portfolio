import profileImage from '@/assets/profile.jpg'
import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { profile } from '@/data/profile'
import { useTranslation } from '@/hooks/useTranslation'

const snippet = [
  ['code', 'TypeScript'],
  ['build', 'React'],
  ['deploy', 'Vercel'],
  ['passion', 'Solving problems'],
] as const

export function Hero() {
  const { t } = useTranslation()

  return (
    <section id="top" className="grid border-b-3 border-line md:grid-cols-2">
      <div className="bg-paper bg-grid px-6 py-10 md:px-9">
        <span className="mb-[22px] inline-block bg-violet px-2.5 py-[3px] text-xs font-bold text-white">
          {t.hero.greeting}
        </span>
        <h1 className="text-[clamp(42px,6.4vw,76px)] tracking-tight">{t.hero.title}</h1>
        <p className="mb-7 mt-[22px] max-w-[340px]">{t.hero.intro}</p>
        <div className="flex flex-wrap gap-3.5">
          <Button variant="lime" href="#projects">
            {t.hero.viewWork} ↗
          </Button>
          <Button href={profile.resumeUrl}>{t.hero.resume} ↓</Button>
        </div>
        <p className="mt-[26px] text-[11px] font-bold uppercase">{t.hero.connect}</p>
        <SocialLinks className="mt-2.5" />
      </div>

      <div className="relative grid min-h-[420px] place-items-center overflow-hidden bg-violet bg-grid-dark px-7 py-12 text-black">
        <div className="relative aspect-[3/4] w-[min(230px,60%)] border-3 border-black bg-neutral-300 shadow-[14px_-14px_0_#c3f04e,14px_-14px_0_3px_#000]">
          <img
            src={profileImage}
            alt={profile.name}
            width={480}
            height={640}
            className="absolute inset-0 size-full object-cover object-top"
          />
        </div>

        <div className="absolute bottom-[9%] right-[7%] max-w-[270px] border-3 border-black bg-[#111] p-3.5 text-xs leading-relaxed text-white shadow-ink">
          <div>
            <span className="text-lime">&gt;</span> const developer = {'{'}
          </div>
          {snippet.map(([key, value]) => (
            <div key={key} className="pl-4">
              <span className="text-white">{key}:</span> '{value}',
            </div>
          ))}
          <div>{'}'}</div>
        </div>
      </div>
    </section>
  )
}
