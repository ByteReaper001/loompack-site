import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'

import { DocsBreadcrumbs } from '@/components/docs/docs-breadcrumbs'
import { DocsCodeEnhancer } from '@/components/docs/docs-code-enhancer'
import { DocsPagination } from '@/components/docs/docs-pagination'
import { DocsToc } from '@/components/docs/docs-toc'
import { DOC_SLUGS, getAdjacentDocs, getDoc } from '@/lib/docs'
import { siteConfig } from '@/lib/site'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams() {
  return DOC_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = await getDoc(slug)
  if (!doc) return { title: 'Not found' }

  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/docs/${doc.slug}` },
    openGraph: {
      type: 'article',
      title: `${doc.title} · loompack`,
      description: doc.description,
      url: `/docs/${doc.slug}`,
    },
  }
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const doc = await getDoc(slug)
  if (!doc) notFound()

  const { previous, next } = await getAdjacentDocs(slug)
  const hasToc = doc.headings.some((heading) => heading.level === 2)

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-10">
      <article className="min-w-0 max-w-3xl py-8 sm:py-10">
        <DocsBreadcrumbs title={doc.title} />

        <header className="mb-10 border-b border-border pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {doc.number} / Documentation
          </p>
          <h1 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
            {doc.title}
          </h1>
          {doc.description ? (
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              {doc.description}
            </p>
          ) : null}
        </header>

        <div
          id="docs-content"
          className="prose-docs"
          dangerouslySetInnerHTML={{ __html: doc.html }}
        />
        <DocsCodeEnhancer />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-sm">
          <a
            href={`${siteConfig.repoUrl}/blob/main/docs/${doc.slug}.md`}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center gap-1.5 rounded text-muted-foreground transition-colors hover:text-foreground"
          >
            Edit this page on GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
          </a>
          <Link
            href="/docs/changelog"
            className="focus-ring rounded font-mono text-[11px] text-subtle transition-colors hover:text-foreground"
          >
            v{siteConfig.version}
          </Link>
        </div>

        <DocsPagination previous={previous} next={next} />
      </article>

      {hasToc ? (
        <aside className="hidden xl:block">
          <div className="terminal-scroll sticky top-20 max-h-[calc(100dvh-5.5rem)] overflow-y-auto py-10">
            <DocsToc headings={doc.headings} />
          </div>
        </aside>
      ) : null}
    </div>
  )
}
