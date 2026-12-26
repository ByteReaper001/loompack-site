'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

import { GitHubMark, SiteLogo } from '@/components/site/brand'
import { sectionLinks, siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

const navLinkClass = 'focus-ring relative rounded-md px-3 py-2 text-sm transition-colors'

function NavUnderline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute inset-x-3 -bottom-[10px] h-px bg-accent transition-opacity',
        active ? 'opacity-100' : 'opacity-0',
      )}
    />
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const onHome = pathname === '/'
  const onDocs = pathname.startsWith('/docs')

  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return undefined

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (!onHome) {
      setActiveSection(null)
      return undefined
    }

    const ids = sectionLinks.map((link) => link.id)
    let frame = 0

    function update() {
      const marker = window.innerHeight * 0.4
      let current: string | null = null
      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= marker) {
          current = rect.bottom > marker ? id : null
        }
      }
      setActiveSection(current)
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
  }, [onHome])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <SiteLogo onClick={closeMenu} />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
          {sectionLinks.map((link) => {
            const isActive = onHome && activeSection === link.id
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  navLinkClass,
                  isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {link.label}
                <NavUnderline active={isActive} />
              </Link>
            )
          })}
          <Link
            href="/docs"
            aria-current={onDocs ? 'page' : undefined}
            className={cn(
              navLinkClass,
              onDocs ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            Docs
            <NavUnderline active={onDocs} />
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="loompack on GitHub"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <GitHubMark className="h-[18px] w-[18px]" />
          </a>
          <Link
            href="/#install"
            className="focus-ring hidden h-9 items-center rounded-lg bg-accent px-3.5 text-sm font-medium text-accent-foreground shadow-[0_10px_22px_-12px_var(--accent)] transition-colors hover:bg-accent/90 sm:inline-flex"
          >
            Get started
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-nav" className="border-t border-border/80 bg-background md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {sectionLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="focus-ring rounded-md px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/docs"
              onClick={closeMenu}
              aria-current={onDocs ? 'page' : undefined}
              className={cn(
                'focus-ring rounded-md px-3 py-2.5 text-[15px] transition-colors hover:bg-surface',
                onDocs ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              Docs
            </Link>
            <div className="mt-3 flex flex-col gap-2 border-t border-border/80 pt-4">
              <Link
                href="/#install"
                onClick={closeMenu}
                className="focus-ring inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Get started
              </Link>
              <a
                href={siteConfig.repoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                className="focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-4 text-sm text-foreground transition-colors hover:bg-surface"
              >
                <GitHubMark className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
