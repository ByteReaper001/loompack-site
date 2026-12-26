import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { SiteLogo } from '@/components/site/brand'
import { siteConfig } from '@/lib/site'

const docLinks = [
  { label: 'Documentation', href: '/docs/getting-started' },
  { label: 'CLI reference', href: '/docs/cli-reference' },
  { label: 'Changelog', href: '/docs/changelog' },
  { label: 'Contributing', href: '/docs/contributing' },
]

const projectLinks = [
  { label: 'GitHub repository', href: siteConfig.repoUrl },
  { label: 'npm package', href: siteConfig.npmUrl },
  { label: 'Report an issue', href: siteConfig.issuesUrl },
  { label: 'License', href: siteConfig.licenseUrl },
  { label: 'Contact', href: siteConfig.authorUrl },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-16">
          <div className="max-w-sm">
            <SiteLogo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Packs your project into one LLM-ready Markdown file. No accounts, no servers, no paid
              APIs.
            </p>
            <p className="mt-4 font-mono text-xs text-subtle">v{siteConfig.version}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                Documentation
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {docLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="focus-ring rounded text-muted-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                Project
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {projectLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center gap-1 rounded text-muted-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-xs leading-relaxed text-subtle">
          <p>© 2026 loompack.</p>
        </div>
      </div>
    </footer>
  )
}
