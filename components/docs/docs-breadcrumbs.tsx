import Link from 'next/link'

export function DocsBreadcrumbs({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-subtle">
        <li>
          <Link href="/" className="focus-ring rounded transition-colors hover:text-foreground">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link
            href="/docs/getting-started"
            className="focus-ring rounded transition-colors hover:text-foreground"
          >
            Docs
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-muted-foreground">
          {title}
        </li>
      </ol>
    </nav>
  )
}
