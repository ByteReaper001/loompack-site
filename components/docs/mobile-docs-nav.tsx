'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Menu, X } from 'lucide-react'

import type { DocNavItem } from '@/lib/docs'
import type { SearchSection } from '@/lib/search'

import { DocsNavList } from './docs-nav-list'
import { DocsSearch } from './docs-search'

export function MobileDocsNav({
  items,
  searchSections,
}: {
  items: DocNavItem[]
  searchSections: SearchSection[]
}) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open documentation menu"
        className="focus-ring inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-foreground transition-colors hover:bg-surface-2"
      >
        <Menu className="h-4 w-4" aria-hidden="true" />
        Menu
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex">
          <Dialog.Popup className="flex h-full w-[min(20rem,86vw)] flex-col overflow-y-auto border-r border-border bg-background p-5 shadow-2xl outline-none">
            <div className="flex items-center justify-between gap-4">
              <Dialog.Title className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                Documentation
              </Dialog.Title>
              <Dialog.Close
                aria-label="Close documentation menu"
                className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Dialog.Close>
            </div>

            <div className="mt-5">
              <DocsSearch sections={searchSections} onNavigate={() => setOpen(false)} />
            </div>

            <nav aria-label="Documentation" className="mt-6">
              <DocsNavList items={items} onNavigate={() => setOpen(false)} />
            </nav>

            <p className="mt-auto pt-8 font-mono text-[10.5px] text-subtle">v0.3.8 · MIT</p>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
