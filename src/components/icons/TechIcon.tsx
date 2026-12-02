import type { ReactNode } from 'react'

import type { TechIconName } from '@/types'

const icons: Record<TechIconName, ReactNode> = {
  react: (
    <>
      <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
      <ellipse cx="12" cy="12" rx="10" ry="4"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>
      </g>
      <circle cx="12" cy="12" r="1.8" fill="#61DAFB"/>
    </>
  ),
  next: (
    <>
      <circle cx="12" cy="12" r="11" fill="#000" stroke="#9a9a9a"/>
      <path d="M8.5 7.5v9M8.5 7.5l7 9M15.5 7.5v5" fill="none" stroke="#fff" strokeWidth="1.6"/>
    </>
  ),
  vue: (
    <>
      <path d="M2 3h4.500L12 12.500 17.500 3H22L12 20z" fill="#41B883"/>
      <path d="M6.500 3 12 12.500 17.500 3h-3.200L12 7 9.700 3z" fill="#35495E"/>
    </>
  ),
  typescript: (
    <>
      <rect width="24" height="24" rx="2" fill="#3178C6"/>
      <text x="12.5" y="19" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="11" fill="#fff" textAnchor="middle">TS</text>
    </>
  ),
  javascript: (
    <>
      <rect width="24" height="24" rx="2" fill="#F7DF1E"/>
      <text x="13" y="19.500" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="11" fill="#000" textAnchor="middle">JS</text>
    </>
  ),
  tailwind: (
    <>
      <path fill="#06B6D4" d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C13.7 10.6 15 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.2 15 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.200-1.600 2.600-2.200 4.200-1.800.9.200 1.600.9 2.300 1.600 1.200 1.200 2.500 2.600 5.500 2.600 3.200 0 5.200-1.600 6-4.800-1.200 1.600-2.600 2.200-4.200 1.800-.9-.2-1.600-.9-2.300-1.600C10.300 13.400 9 12 6 12z"/>
    </>
  ),
  bootstrap: (
    <>
      <rect width="24" height="24" rx="5" fill="#7952B3"/>
      <text x="12" y="18" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="15" fill="#fff" textAnchor="middle">B</text>
    </>
  ),
  html: (
    <>
      <path d="M8 7 3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" fill="none" stroke="#E34F26" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  node: (
    <>
      <path d="M12 1.5 21 6.75v10.5L12 22.5 3 17.25V6.75z" fill="#339933"/>
      <text x="12" y="15.3" fontSize="8" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="Arial,sans-serif">JS</text>
    </>
  ),
  express: (
    <>
      <text x="12" y="17" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="14" fill="currentColor" textAnchor="middle">ex</text>
    </>
  ),
  php: (
    <>
      <ellipse cx="12" cy="12" rx="11" ry="6.500" fill="#777BB4"/>
      <text x="12" y="14.800" fontSize="7.500" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="Arial,sans-serif">php</text>
    </>
  ),
  laravel: (
    <>
      <rect width="24" height="24" rx="5" fill="#FF2D20"/>
      <text x="12" y="18" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="15" fill="#fff" textAnchor="middle">L</text>
    </>
  ),
  python: (
    <>
      <path d="M12 2C7.500 2 7.500 4 7.500 4v2.500H12V7.500H5.500S2 7 2 12s3 5 3 5h2v-2.500s0-3 3-3h4.500s2.500 0 2.500-2.500V4.500S17.500 2 12 2z" fill="#3776AB"/>
      <path d="M12 22c4.500 0 4.500-2 4.500-2v-2.500H12V16.500h6.500S22 17 22 12s-3-5-3-5h-2v2.500s0 3-3 3H9.500S7 12.500 7 15v4.500S7.500 22 12 22z" fill="#FFD43B"/>
      <circle cx="9.500" cy="4.800" r=".9" fill="#fff"/>
      <circle cx="14.500" cy="19.200" r=".9" fill="#fff"/>
    </>
  ),
  spring: (
    <>
      <circle cx="12" cy="12" r="11" fill="#6DB33F"/>
      <path d="M17.500 6c-5.500 0-9 3-9 7.500 0 1.300.4 2.200 1 2.900C14.500 16.500 17.500 12 17.500 6z" fill="#fff"/>
    </>
  ),
  mysql: (
    <>
      <g fill="none" stroke="#00758F" strokeWidth="2">
      <ellipse cx="12" cy="6" rx="7" ry="3"/>
      <path d="M5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6"/>
      </g>
      <path d="M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3" fill="none" stroke="#F29111" strokeWidth="2"/>
    </>
  ),
  mongodb: (
    <>
      <path d="M12 1.5c0 0 5.500 5 5.500 11 0 4.200-2.700 7-4.900 8V22.500h-1.200V20.500C9.200 19.500 6.500 16.700 6.500 12.500c0-6 5.500-11 5.500-11z" fill="#47A248"/>
      <path d="M12 14v8" stroke="#fff" strokeWidth=".9"/>
    </>
  ),
  postgresql: (
    <>
      <g fill="none" stroke="#336791" strokeWidth="2">
      <ellipse cx="12" cy="6" rx="7" ry="3"/>
      <path d="M5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3"/>
      </g>
    </>
  ),
  git: (
    <>
      <path d="M12 1.500 22.500 12 12 22.500 1.500 12z" fill="#F05032"/>
      <g fill="none" stroke="#fff" strokeWidth="1.500">
      <path d="M10.500 8v8M10.500 10.500l4.500 1"/>
      </g>
      <g fill="#fff">
      <circle cx="10.500" cy="8" r="1.700"/>
      <circle cx="10.500" cy="16" r="1.700"/>
      <circle cx="15" cy="11.500" r="1.700"/>
      </g>
    </>
  ),
  docker: (
    <>
      <g fill="#2496ED">
      <rect x="5" y="9" width="3" height="3"/>
      <rect x="8.500" y="9" width="3" height="3"/>
      <rect x="12" y="9" width="3" height="3"/>
      <rect x="8.500" y="5.500" width="3" height="3"/>
      <rect x="12" y="5.500" width="3" height="3"/>
      <path d="M2 12.500h17c1 0 2-.7 2.300-1.800.8.200 1.400.6 1.700 1.200-.7.400-1.400.5-2 .4C19.500 17 15.500 19.500 10.500 19.500 5.500 19.500 2.800 16.500 2 12.500z"/>
      </g>
    </>
  ),
  vercel: (
    <>
      <path d="M12 3 22 20H2z" fill="currentColor"/>
    </>
  ),
  figma: (
    <>
      <path d="M8 2h4v6H8a3 3 0 0 1 0-6z" fill="#F24E1E"/>
      <path d="M12 2h4a3 3 0 0 1 0 6h-4z" fill="#FF7262"/>
      <path d="M8 8h4v6H8a3 3 0 0 1 0-6z" fill="#A259FF"/>
      <circle cx="15" cy="11" r="3" fill="#1ABCFE"/>
      <path d="M12 14v3a3 3 0 1 1-3-3z" fill="#0ACF83"/>
    </>
  ),
  cicd: (
    <>
      <path d="M12 12c-2-3-3.500-4-5.500-4a4 4 0 0 0 0 8c2 0 3.500-1 5.500-4zm0 0c2 3 3.500 4 5.500 4a4 4 0 0 0 0-8c-2 0-3.500 1-5.500 4z" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round"/>
    </>
  ),
  aws: (
    <>
      <text x="12" y="11.500" fontSize="9" fontWeight="700" textAnchor="middle" fill="currentColor" fontFamily="Arial,sans-serif">aws</text>
      <path d="M4 15.500c4.500 3.500 11.500 3.500 16 0" fill="none" stroke="#FF9900" strokeWidth="2" strokeLinecap="round"/>
      <path d="M17 14l3 1.500-1.500 3" fill="none" stroke="#FF9900" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  powerbi: (
    <>
      <rect x="3" y="12" width="5" height="9" rx="1" fill="#F2C811"/>
      <rect x="9.500" y="7" width="5" height="14" rx="1" fill="#E8A800"/>
      <rect x="16" y="2" width="5" height="19" rx="1" fill="#F2C811"/>
    </>
  ),
  postman: (
    <>
      <circle cx="12" cy="12" r="11" fill="#FF6C37"/>
      <path d="M8.500 16.500 15 8.500M12.500 8.500H15v2.500" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
  vscode: (
    <>
      <path d="M17 2 8.500 10 4 6.500 2 7.500v9l2 1 4.500-3.500L17 22l5-2.500v-15z" fill="#007ACC"/>
      <path d="M17 7.500v9L11 12z" fill="#fff"/>
    </>
  ),
  jira: (
    <>
      <path d="M12 2 22 12 12 22 2 12z" fill="#2684FF"/>
      <path d="M12 7l5 5-5 5-5-5z" fill="#0052CC"/>
    </>
  ),
  mobaxterm: (
    <>
      <rect x="2" y="3.500" width="20" height="17" rx="2" fill="#3A3A3A" stroke="#6BAA3E" strokeWidth="1.500"/>
      <path d="M6 9l3.500 3L6 15M11.500 15.500h5" fill="none" stroke="#6BAA3E" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round"/>
    </>
  ),
}

interface TechIconProps {
  name: TechIconName
  className?: string
}

/** Brand-style logo for a technology. Single-colour logos use `currentColor`. */
export function TechIcon({ name, className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  )
}
