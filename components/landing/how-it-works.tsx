const steps = [
  {
    number: '01',
    title: 'Scan',
    description:
      'Walks your project, discovers files and folders, and builds the directory structure that heads every generated context file.',
    badge: 'border-accent/25 bg-accent/10 text-accent',
    line: 'from-accent/50',
  },
  {
    number: '02',
    title: 'Filter & Redact',
    description:
      'Ignore rules, exclusion patterns, binary detection, and secret-redaction rules remove unwanted content and replace recognized credentials with [REDACTED].',
    badge: 'border-destructive/25 bg-destructive/10 text-destructive',
    line: 'from-destructive/45',
  },
  {
    number: '03',
    title: 'Generate',
    description:
      'Each selected file is read once, wrapped in a language-tagged code fence, and assembled into a single Markdown document named context.md.',
    badge: 'border-accent-2/25 bg-accent-2/10 text-accent-2',
    line: 'from-accent-2/50',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
            Three steps. One context file.
          </h2>
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.number} className="relative">
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-10 left-[21px] top-11 w-px bg-gradient-to-b to-border md:bottom-auto md:left-[2.75rem] md:right-[-2rem] md:top-[21px] md:h-px md:w-auto md:bg-gradient-to-r ${step.line}`}
                />
              ) : null}
              <span
                className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-xs ${step.badge}`}
              >
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-medium tracking-[-0.01em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
