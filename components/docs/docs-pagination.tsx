import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import type { DocNavItem } from '@/lib/docs'

export function DocsPagination({
  previous,
  next,
}: {
  previous: DocNavItem | null
  next: DocNavItem | null
}) {
  return (
    <nav
      aria-label="Documentation pagination"
      className="mt-10 grid gap-3 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={`/docs/${previous.slug}`}
          className="focus-ring group flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/35 hover:bg-surface-2/50"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            Previous
          </span>
          <span className="text-[15px] font-medium text-foreground">{previous.title}</span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}

      {next ? (
        <Link
          href={`/docs/${next.slug}`}
          className="focus-ring group flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/35 hover:bg-surface-2/50 sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle sm:justify-end">
            Next
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          <span className="text-[15px] font-medium text-foreground">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  )
}
