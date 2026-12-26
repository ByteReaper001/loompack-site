'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'

import { searchDocs, searchHref, type SearchSection } from '@/lib/search'
import { cn } from '@/lib/utils'

export function DocsSearch({
  sections,
  onNavigate,
}: {
  sections: SearchSection[]
  onNavigate?: () => void
}) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const pathname = usePathname()
  const router = useRouter()
  const inputId = useId()
  const listId = useId()

  const trimmed = query.trim()
  const results = useMemo(() => searchDocs(sections, query), [sections, query])
  const open = trimmed.length > 0

  useEffect(() => {
    setQuery('')
    setActive(0)
  }, [pathname])

  useEffect(() => {
    setActive(0)
  }, [trimmed])

  function close() {
    setQuery('')
    setActive(0)
    onNavigate?.()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => Math.min(index + 1, Math.max(results.length - 1, 0)))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter') {
      const result = results[active]
      if (!result) return
      event.preventDefault()
      router.push(searchHref(result))
      close()
    } else if (event.key === 'Escape') {
      setQuery('')
      setActive(0)
    }
  }

  const activeIndex = Math.min(active, Math.max(results.length - 1, 0))

  return (
    <div>
      <label htmlFor={inputId} className="sr-only">
        Search documentation
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search docs"
          autoComplete="off"
          spellCheck={false}
          aria-controls={open ? listId : undefined}
          aria-expanded={open}
          className="h-9 w-full rounded-lg border border-border bg-background pl-8 pr-8 font-mono text-[12.5px] text-foreground placeholder:text-subtle transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-ring/25 [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setActive(0)
            }}
            aria-label="Clear search"
            className="focus-ring absolute right-1.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-subtle transition-colors hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {open ? (
        <div className="mt-2 overflow-hidden rounded-lg border border-border bg-background">
          {results.length > 0 ? (
            <ul id={listId} className="max-h-80 overflow-y-auto p-1">
              {results.map((result, index) => (
                <li key={`${result.slug}-${result.id}-${result.heading}`}>
                  <Link
                    href={searchHref(result)}
                    onClick={close}
                    onMouseEnter={() => setActive(index)}
                    className={cn(
                      'focus-ring block rounded-md px-2.5 py-2 transition-colors',
                      index === activeIndex ? 'bg-surface-2' : 'hover:bg-surface-2/60',
                    )}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                      {result.heading === result.pageTitle
                        ? result.pageTitle
                        : `${result.pageTitle} / ${result.heading}`}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                      {result.snippet}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-3 text-xs leading-relaxed text-muted-foreground">
              No matches for &ldquo;{trimmed}&rdquo;. Try a flag name or a feature.
            </p>
          )}
          <p role="status" aria-live="polite" className="sr-only">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>
        </div>
      ) : null}
    </div>
  )
}
