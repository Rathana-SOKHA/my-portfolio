import type { BrandColor } from '@/types'

/**
 * Tailwind only generates classes it can find as full strings, so these are listed
 * explicitly. Each entry pairs a background with a readable text colour.
 */
export const brand: Record<BrandColor, { bg: string; hoverBg: string }> = {
  lime: { bg: 'bg-lime text-black', hoverBg: 'hover:bg-lime hover:text-black' },
  violet: { bg: 'bg-violet text-white', hoverBg: 'hover:bg-violet hover:text-white' },
}
