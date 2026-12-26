export type SearchSection = {
  slug: string
  pageTitle: string
  heading: string
  id: string
  text: string
}

export type SearchResult = SearchSection & {
  snippet: string
  score: number
}

function buildSnippet(text: string, terms: string[]): string {
  const lower = text.toLowerCase()
  let index = -1
  for (const term of terms) {
    const found = lower.indexOf(term)
    if (found !== -1 && (index === -1 || found < index)) index = found
  }
  if (index === -1) return text.slice(0, 130) + (text.length > 130 ? '…' : '')

  const start = Math.max(0, index - 52)
  const end = Math.min(text.length, index + 108)
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`
}

export function searchDocs(sections: SearchSection[], query: string, limit = 12): SearchResult[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return []

  const terms = normalized.split(/\s+/).filter(Boolean)
  const results: SearchResult[] = []

  for (const section of sections) {
    const title = section.pageTitle.toLowerCase()
    const heading = section.heading.toLowerCase()
    const text = section.text.toLowerCase()
    const haystack = `${title} ${heading} ${text} ${section.slug}`

    if (!terms.every((term) => haystack.includes(term))) continue

    let score = 0
    for (const term of terms) {
      if (title.includes(term)) score += 6
      if (heading.includes(term)) score += 4
      if (text.includes(term)) score += 1
    }
    if (title.includes(normalized) || heading.includes(normalized)) score += 8

    results.push({
      ...section,
      score,
      snippet: buildSnippet(section.text, terms),
    })
  }

  results.sort((a, b) => b.score - a.score)
  return results.slice(0, limit)
}

export function searchHref(result: Pick<SearchSection, 'slug' | 'id'>): string {
  return `/docs/${result.slug}${result.id ? `#${result.id}` : ''}`
}
