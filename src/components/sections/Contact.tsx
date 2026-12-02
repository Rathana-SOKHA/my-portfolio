import profileImage from '@/assets/profile.jpg'
import { ContactLink } from '@/components/cards/ContactLink'
import { profile } from '@/data/profile'
import { useTranslation } from '@/hooks/useTranslation'

export function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="grid border-b-3 border-line md:grid-cols-2">
      <div className="grid content-center justify-items-center gap-[34px] border-b-3 border-line bg-lime bg-grid-dark px-[30px] py-10 text-black md:border-b-0 md:border-r-3">
        {/* Speech bubble */}
        <div className="relative max-w-[380px] border-3 border-black bg-white px-[22px] py-[18px] text-center shadow-ink after:absolute after:-bottom-[15px] after:left-1/2 after:size-6 after:-translate-x-1/2 after:rotate-45 after:border-b-3 after:border-r-3 after:border-black after:bg-white">
          <h2 className="mb-2 text-[clamp(20px,2.6vw,28px)]">{t.contact.title}</h2>
          <p className="text-xs">{t.contact.subtitle}</p>
        </div>
        <img
          src={profileImage}
          alt={profile.name}
          width={150}
          height={150}
          className="size-[150px] border-3 border-black bg-neutral-300 object-cover object-[center_12%] shadow-ink"
        />
      </div>

      <div className="grid content-center gap-5 p-[22px] sm:grid-cols-2 md:p-[30px]">
        <ContactLink wide accent href={`mailto:${profile.email}`} icon="mail" label={t.contact.email} value={profile.email} />
        <ContactLink wide href={profile.phoneHref} icon="phone" label={t.contact.phoneTelegram} value={profile.phone} />
        <ContactLink href={profile.github.href} icon="github" label="GitHub" value={profile.github.label} />
        <ContactLink href={profile.linkedin.href} icon="linkedin" label="LinkedIn" value={profile.linkedin.label} />
      </div>
    </section>
  )
}
