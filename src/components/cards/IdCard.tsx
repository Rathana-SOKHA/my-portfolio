import profileImage from '@/assets/profile.jpg'
import { Tag } from '@/components/ui/Tag'
import { profile } from '@/data/profile'
import { useTranslation } from '@/hooks/useTranslation'

/** Tilted "badge" with the profile photo, stacked on a lime card. */
export function IdCard() {
  const { t } = useTranslation()

  return (
    <div className="relative w-[min(290px,100%)] before:absolute before:inset-0 before:rotate-6 before:border-3 before:border-black before:bg-lime before:shadow-[6px_6px_0_#000]">
      <div className="relative -rotate-3 border-3 border-black bg-white text-black shadow-ink-lg">
        <div className="flex items-center justify-between border-b-3 border-black bg-violet px-3 py-2 text-white text-xs font-bold">
          <span>{t.about.label}</span>
          <i className="h-2.5 w-[42px] rounded-md border-2 border-black bg-white" />
        </div>
        <div className="grid gap-3 p-4">
          <img
            src={profileImage}
            alt={profile.name}
            width={300}
            height={300}
            className="aspect-square w-full border-3 border-black bg-neutral-300 object-cover object-[center_12%]"
          />
          <div>
            <b className="block font-display text-xl uppercase leading-tight">{profile.name}</b>
            <span className="text-xs font-bold">{t.hero.title}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Tag tone="onLight" size="xs">
              {t.about.remote}
            </Tag>
            <Tag tone="onLight" size="xs">
              {t.about.basedIn}
            </Tag>
          </div>
        </div>
        <div className="h-[26px] border-t-3 border-black bg-barcode" />
      </div>
    </div>
  )
}
