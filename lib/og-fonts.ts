type OgFont = {
  name: 'Geist' | 'Geist Mono'
  data: ArrayBuffer
  weight: 400 | 600
  style: 'normal'
}

async function loadGoogleFont(name: OgFont['name'], weight: OgFont['weight']) {
  try {
    const family = name.replace(' ', '+')
    const cssResponse = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&display=swap`,
      { cache: 'force-cache' },
    )
    if (!cssResponse.ok) return null

    const css = await cssResponse.text()
    const url = /src:\s*url\(([^)]+)\)/.exec(css)?.[1]
    if (!url) return null

    const fontResponse = await fetch(url, { cache: 'force-cache' })
    if (!fontResponse.ok) return null

    return { name, data: await fontResponse.arrayBuffer(), weight, style: 'normal' } as OgFont
  } catch {
    return null
  }
}

export async function getOgFonts(): Promise<{ fonts: OgFont[] } | Record<string, never>> {
  const fonts = (
    await Promise.all([
      loadGoogleFont('Geist', 400),
      loadGoogleFont('Geist', 600),
      loadGoogleFont('Geist Mono', 400),
      loadGoogleFont('Geist Mono', 600),
    ])
  ).filter((font): font is OgFont => font !== null)

  return fonts.length > 0 ? { fonts } : {}
}
