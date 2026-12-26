'use client'

import { useEffect, useMemo, useState } from 'react'

import type { DocHeading } from '@/lib/docs'
import { cn } from '@/lib/utils'

export function DocsToc({ headings }: { headings: DocHeading[] }) {
  const items = useMemo(
    () => headings.filter((heading) => heading.level === 2 || heading.level === 3),
    [headings],
  )
  const [active, setActive] = useState(items[0]?.id ?? '')

  useEffect(() => {
    let frame = 0

    function update() {
      const marker = 120
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4

      if (atBottom && items.length > 0) {
        setActive(items[items.length - 1].id)
        return
      }

      let current = items[0]?.id ?? ''
      for (const heading of items) {
        const element = document.getElementById(heading.id)
        if (element && element.getBoundingClientRect().top <= marker) current = heading.id
      }
      setActive(current)
    }

    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [items])

  if (items.length === 0) return null

  return (
    <nav aria-label="On this page">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
        On this page
      </p>
      <ul className="mt-3 flex flex-col border-l border-border">
        {items.map((heading) => {
          const isActive = active === heading.id
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'focus-ring -ml-px block border-l py-1.5 text-[13px] leading-snug transition-colors',
                  heading.level === 3 ? 'pl-6' : 'pl-3',
                  isActive
                    ? 'border-accent text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                {heading.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
