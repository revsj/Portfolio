import type { CreativeItem } from './types'

export const creativeQuote = {
  text: 'Don’t be afraid to be afraid.',
  source: 'Lantern Series',
} as const

/**
 * Real creative items from Revo's brief. Tiles without a `url` render as
 * non-clickable cards with a "link to be added" note.
 */
export const creativeItems: CreativeItem[] = [
  {
    id: 'kiroverse-promo',
    index: '01',
    category: 'Promo & engagement video',
    title: 'KiroVerse Workshop promo & engagement video',
    note: 'KiroVerse Workshop · Jun 19, 2026',
    platform: 'Facebook',
    linkLabel: 'Watch reel',
    url: 'https://www.facebook.com/share/r/1JpnPNAzJE/',
  },
  {
    id: 'comday-content',
    index: '02',
    category: 'Event content & interviews',
    title: 'AWS Student Community Day — content & interviews',
    note: 'Mega Manila 2026',
  },
  {
    id: 'hosting-documentation',
    index: '03',
    category: 'Hosting & documentation',
    title: 'Event hosting & documentation',
    note: 'Build Over Nights · Buildspace 2.0',
  },
  {
    id: 'short-form-recap',
    index: '04',
    category: 'Short-form video',
    title: 'Short-form video & community recaps',
    note: 'Tech community stories',
  },
]
