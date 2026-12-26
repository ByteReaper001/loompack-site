import type { ComponentType } from 'react'
import {
  ChartColumn,
  FileX2,
  GitCompareArrows,
  KeyRound,
  SquareTerminal,
  Unplug,
} from 'lucide-react'

import { cn } from '@/lib/utils'

type Tone = 'teal' | 'forest' | 'rose' | 'amber'

const tones: Record<Tone, string> = {
  teal: 'text-accent',
  forest: 'text-accent-2',
  rose: 'text-destructive',
  amber: 'text-warm',
}

type Feature = {
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  title: string
  description: string
  tone: Tone
}

const features: Feature[] = [
  {
    icon: FileX2,
    title: 'Respects Your Ignores',
    description:
      'Reads your root .gitignore and skips junk folders, lockfiles, and binary files automatically. Add --include or --exclude when you need finer control.',
    tone: 'forest',
  },
  {
    icon: KeyRound,
    title: 'Secret Redaction',
    description:
      'Detects private keys, cloud and service tokens, Stripe live keys, and assigned passwords. Sensitive values are replaced with [REDACTED] by default.',
    tone: 'rose',
  },
  {
    icon: GitCompareArrows,
    title: 'Diff Mode',
    description:
      'Pack only files changed since your last commit instead of processing the whole project. Perfect for review follow-ups and debugging a branch.',
    tone: 'teal',
  },
  {
    icon: ChartColumn,
    title: 'Token Statistics',
    description:
      'Identify the largest files and estimate token usage with a four-characters-per-token rule before sending context to a model.',
    tone: 'amber',
  },
  {
    icon: SquareTerminal,
    title: 'Interactive Menu',
    description:
      'Run loom in a terminal for a keyboard-driven menu. Choose an operation, edit flags at the prompt, and read results in place.',
    tone: 'teal',
  },
  {
    icon: Unplug,
    title: 'Zero Configuration',
    description:
      'No configuration files, accounts, or external services. Run loom directly inside any directory with Node.js 18 or newer.',
    tone: 'forest',
  },
]

const cardClass =
  'group relative flex flex-col rounded-2xl border border-glass-border bg-glass p-6 shadow-[inset_0_1px_0_0_var(--glass-highlight),0_24px_48px_-32px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-glass-strong hover:shadow-[inset_0_1px_0_0_var(--glass-highlight),0_30px_56px_-32px_rgba(20,184,166,0.32)]'

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 overflow-hidden border-b border-border">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[6%] top-1/3 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute right-[8%] top-1/4 h-64 w-64 rounded-full bg-accent-2/10 blur-[120px]" />
        <div className="absolute bottom-8 left-1/3 h-64 w-64 rounded-full bg-warm/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Features
          </p>
          <h2 className="mt-3 text-balance text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
            Everything your AI workflow needs. Nothing it doesn&apos;t.
          </h2>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <li key={feature.title} className={cardClass}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-glass-border bg-glass-strong shadow-[inset_0_1px_0_0_var(--glass-highlight)]">
                  <Icon className={cn('h-[18px] w-[18px]', tones[feature.tone])} aria-hidden />
                </span>
                <h3 className="mt-5 text-[17px] font-medium tracking-[-0.01em] text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
