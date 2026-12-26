import { ArrowUpRight } from 'lucide-react'

import { GitHubMark } from '@/components/site/brand'
import { CopyButton } from '@/components/ui/copy-button'
import { siteConfig } from '@/lib/site'

export function Install() {
  return (
    <section id="install" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Installation
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
            Up and running in seconds.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Install loompack globally and run it from any project directory.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="on-slate overflow-hidden rounded-xl border border-[#272d33] bg-[#14171a] shadow-[0_30px_66px_-38px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between gap-4 border-b border-border bg-surface-2/70 px-4 py-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Global install
              </span>
              <CopyButton text={`${siteConfig.installCommand}\n${siteConfig.command}`} />
            </div>
            <div className="flex flex-col gap-1.5 px-4 py-4 font-mono text-[13px] sm:px-5 sm:text-sm">
              <div className="flex items-baseline gap-2.5 overflow-x-auto">
                <span aria-hidden="true" className="select-none text-subtle">
                  $
                </span>
                <code className="whitespace-nowrap text-foreground">
                  npm install -g <span className="text-accent">{siteConfig.packageName}</span>
                </code>
              </div>
              <div className="flex items-baseline gap-2.5 overflow-x-auto">
                <span aria-hidden="true" className="select-none text-subtle">
                  $
                </span>
                <code className="whitespace-nowrap text-foreground">{siteConfig.command}</code>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Prefer not to install? Run it directly:
          </p>

          <div className="on-slate mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#272d33] bg-[#14171a] px-4 py-3 shadow-[0_20px_44px_-34px_rgba(0,0,0,0.7)] transition-colors hover:border-accent/30 sm:px-5">
            <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-foreground sm:text-sm">
              <span aria-hidden="true" className="select-none text-subtle">
                ${' '}
              </span>
              npx <span className="text-accent">{siteConfig.packageName}</span>
            </code>
            <CopyButton text={siteConfig.npxCommand} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a
              href={siteConfig.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded text-muted-foreground transition-colors hover:text-foreground"
            >
              <GitHubMark className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.npmUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded text-muted-foreground transition-colors hover:text-foreground"
            >
              npm package
              <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
            </a>
            <span className="font-mono text-xs text-subtle">Node.js 18 or newer</span>
          </div>
        </div>
      </div>
    </section>
  )
}
