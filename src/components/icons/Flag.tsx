export type FlagCountry = 'kh' | 'gb'

interface FlagProps {
  country: FlagCountry
  className?: string
}

/** Simplified Cambodian (kh) and British (gb) flags. */
export function Flag({ country, className }: FlagProps) {
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      {country === 'kh' ? (
        <>
          <rect width="30" height="20" fill="#032ea1"/>
          <rect y="5" width="30" height="10" fill="#e00025"/>
          <g fill="#fff">
          <rect x="9.5" y="12" width="11" height="1.4"/>
          <rect x="10.5" y="10.4" width="9" height="1.6"/>
          <path d="M13.2 10.4 13.6 6.6 15 5.6 16.4 6.6 16.8 10.4Z"/>
          <path d="M10.6 10.4 11 8 12 7.3 13 8 13.2 10.4Z"/>
          <path d="M16.8 10.4 17 8 18 7.3 19 8 19.4 10.4Z"/>
          </g>
        </>
      ) : (
        <>
          <rect width="30" height="20" fill="#012169"/>
          <path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4"/>
          <path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" strokeWidth="1.6"/>
          <path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6"/>
          <path d="M15 0V20M0 10H30" stroke="#c8102e" strokeWidth="3.6"/>
        </>
      )}
    </svg>
  )
}
