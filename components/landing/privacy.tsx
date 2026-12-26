import Link from 'next/link'
import { ArrowRight, Radar, UserX, WifiOff } from 'lucide-react'

const statements = [
  {
    icon: WifiOff,
    title: 'No network requests',
    description:
      'Your project contents are processed locally. Nothing is uploaded to external servers.',
    tone: 'border-accent-2/25 bg-accent-2/10 text-accent-2',
  },
  {
    icon: UserX,
    title: 'No accounts',
    description: 'No registration, authentication, or API credentials are needed.',
    tone: 'border-accent/25 bg-accent/10 text-accent',
  },
  {
    icon: Radar,
    title: 'No telemetry',
    description: 'No usage analytics or background tracking.',
    tone: 'border-warm/30 bg-warm/10 text-warm',
  },
]

const limitations = [
  {
    title: 'Pattern-based redaction',
    description:
      'Secret detection is pattern-based. Unusual or unsupported formats may not be detected.',
  },
  {
    title: 'Estimated token counts',
    description:
      'Token counts are estimates, not exact tokenizer measurements. They use roughly four characters per token.',
  },
  {
    title: 'Review before sharing',
    description: 'Always review context.md before sharing it externally.',
  },
]

export function Privacy() {
  return (
    <section id="privacy" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Privacy &amp; trust
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
            Your code stays yours.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            loompack reads files from the directory you run it in and writes one Markdown file
            back. There is nothing in between.
          </p>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {statements.map((statement) => {
            const Icon = statement.icon
            return (
              <li key={statement.title} className="border-t border-border pt-6">
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${statement.tone}`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[17px] font-medium tracking-[-0.01em] text-foreground">
                  {statement.title}
                </h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                  {statement.description}
                </p>
              </li>
            )
          })}
        </ul>

        <div className="mt-14 grid gap-8 rounded-xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.4),0_28px_60px_-44px_rgba(0,0,0,0.8)] sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          <div>
            <h3 className="text-xl font-medium tracking-[-0.015em] text-foreground">
              Built with transparency.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Redaction and token estimates are helpful heuristics, not guarantees. Here is what
              that means in practice.
            </p>
            <Link
              href="/docs/secret-redaction"
              className="focus-ring group mt-5 inline-flex items-center gap-1.5 rounded text-sm text-accent transition-colors hover:text-foreground"
            >
              How redaction works
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ul className="flex flex-col">
            {limitations.map((item, index) => (
              <li
                key={item.title}
                className={`flex gap-4 py-4 first:pt-0 last:pb-0 ${
                  index > 0 ? 'border-t border-border' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-warm"
                />
                <div>
                  <h4 className="text-[14px] font-medium text-foreground">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
