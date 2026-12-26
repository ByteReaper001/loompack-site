import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { HeroTerminal } from '@/components/landing/hero-terminal'
import { GitHubMark } from '@/components/site/brand'
import { siteConfig } from '@/lib/site'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-loompack.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover object-[24%_40%] opacity-45 blur-[5px] sm:object-[82%_32%] sm:opacity-55"
        />
        <div className="absolute inset-0 bg-[radial-gradient(68rem_32rem_at_50%_14%,var(--background)_0%,color-mix(in_oklab,var(--background)_78%,transparent)_54%,color-mix(in_oklab,var(--background)_25%,transparent)_82%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[26rem] bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>
      <div aria-hidden="true" className="hero-warp pointer-events-none absolute inset-0 -z-10" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            v{siteConfig.version}
          </p>

          <h1 className="mt-6 text-[clamp(1.75rem,8.2vw,2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem]">
            <span className="block whitespace-nowrap">Turn your codebase into</span>
            <span className="block whitespace-nowrap">LLM-ready context.</span>
            <span className="block text-accent">One command.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            loompack is a local-first CLI that packs your project into a single Markdown file. No
            accounts, no servers, no paid APIs.
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="#install"
              className="focus-ring group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground shadow-[0_14px_30px_-14px_rgba(20,184,166,0.55)] transition-colors hover:bg-accent/90 sm:w-auto"
            >
              Get started
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href={siteConfig.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground shadow-[0_10px_24px_-18px_rgba(0,0,0,0.7)] transition-colors hover:border-accent/40 hover:bg-surface-2 sm:w-auto"
            >
              <GitHubMark className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <HeroTerminal />
        </div>
      </div>
    </section>
  )
}
