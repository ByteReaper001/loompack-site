import type { DocNavItem } from '@/lib/docs'
import type { SearchSection } from '@/lib/search'

import { DocsNavList } from './docs-nav-list'
import { DocsSearch } from './docs-search'

export function DocsSidebar({
  items,
  searchSections,
}: {
  items: DocNavItem[]
  searchSections: SearchSection[]
}) {
  return (
    <div className="flex flex-col gap-6">
      <DocsSearch sections={searchSections} />
      <nav aria-label="Documentation">
        <p className="px-2 pb-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
          Documentation
        </p>
        <DocsNavList items={items} />
      </nav>
    </div>
  )
}
