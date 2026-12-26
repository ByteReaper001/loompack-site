import { ImageResponse } from 'next/og'

import { OgImageContent, ogAlt, ogSize } from '@/components/og-image'
import { getOgFonts } from '@/lib/og-fonts'

export const alt = ogAlt
export const size = ogSize
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const fontOptions = await getOgFonts()
  return new ImageResponse(<OgImageContent />, { ...ogSize, ...fontOptions })
}
