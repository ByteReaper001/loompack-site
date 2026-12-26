import type { ReactNode } from 'react'

import { DocsSidebar } from '@/components/docs/docs-sidebar'
import { MobileDocsNav } from '@/components/docs/mobile-docs-nav'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { getDocsNavigation, getSearchSections } from '@/lib/docs'
import { siteConfig } from '@/lib/site'

export default async function DocsLayout({ children }: { children: ReactNode }) {
  const [items, searchSections] = await Promise.all([getDocsNavigation(), getSearchSections()])

  return (
    <>
      <SiteHeader />

      <div className="border-b border-border lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <MobileDocsNav items={items} searchSections={searchSections} />
          <span className="font-mono text-[11px] text-subtle">
            Documentation · v{siteConfig.version}
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 sm:px-6 lg:gap-10">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="terminal-scroll sticky top-20 max-h-[calc(100dvh-5.5rem)] overflow-y-auto py-8 pr-2">
            <DocsSidebar items={items} searchSections={searchSections} />
            <p className="mt-6 px-2 font-mono text-[10.5px] text-subtle">
              v{siteConfig.version} · MIT License
            </p>
          </div>
        </aside>

        <main id="main-content" className="min-w-0 flex-1">
          {children}
        </main>
      </div>

      <SiteFooter />
    </>
  )
}
