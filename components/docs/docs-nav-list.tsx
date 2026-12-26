'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { DocNavItem } from '@/lib/docs'
import { cn } from '@/lib/utils'

export function DocsNavList({
  items,
  onNavigate,
}: {
  items: DocNavItem[]
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <ul className="flex flex-col gap-0.5">
      {items.map((item) => {
        const active = pathname === `/docs/${item.slug}`
        return (
          <li key={item.slug}>
            <Link
              href={`/docs/${item.slug}`}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'focus-ring flex items-baseline gap-3 rounded-lg px-2 py-2 text-sm transition-colors',
                active
                  ? 'bg-surface-2 text-foreground'
                  : 'text-muted-foreground hover:bg-surface/70 hover:text-foreground',
              )}
            >
              <span
                className={cn(
                  'font-mono text-[10.5px] tabular-nums',
                  active ? 'text-accent' : 'text-subtle',
                )}
              >
                {item.number}
              </span>
              <span>{item.title}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
