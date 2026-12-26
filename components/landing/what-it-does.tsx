import { ArrowDown, ArrowRight } from 'lucide-react'

const inputTree = [
  { text: 'my-project/', kind: 'root' },
  { text: '├── src/', kind: 'dir' },
  { text: '│   ├── app.js', kind: 'file' },
  { text: '│   └── utils.js', kind: 'file' },
  { text: '├── tests/', kind: 'dir' },
  { text: '│   └── app.test.js', kind: 'file' },
  { text: '├── .env', kind: 'sensitive' },
  { text: '├── .gitignore', kind: 'file' },
  { text: '└── package.json', kind: 'file' },
] as const

const inputTone: Record<(typeof inputTree)[number]['kind'], string> = {
  root: 'text-foreground',
  dir: 'text-foreground',
  file: 'text-muted-foreground',
  sensitive: 'text-warm',
}

export function WhatItDoes() {
  return (
    <section id="what-it-does" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <header className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            The output
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
            Your entire project. One context file.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Stop pasting files individually. Give your AI the context it needs.
          </p>
        </header>

        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_2.5rem_minmax(0,1.2fr)] lg:items-stretch lg:gap-3">
          {/* Input */}
          <div className="on-slate flex flex-col overflow-hidden rounded-xl border border-[#272d33] bg-[#14171a] shadow-[0_24px_60px_-38px_rgba(0,0,0,0.7)] lg:self-center">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-2/60 px-4 py-2.5">
              <span className="font-mono text-xs text-accent">my-project/</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Input
              </span>
            </div>
            <div className="px-4 py-4 font-mono text-[12px] leading-[1.85] sm:px-5 sm:text-[13px]">
              {inputTree.map((line) => (
                <div
                  key={line.text}
                  className={`whitespace-pre ${inputTone[line.kind]}`}
                >
                  {line.text}
                </div>
              ))}
            </div>
            <div className="border-t border-border px-4 py-3 text-xs leading-relaxed text-subtle sm:px-5">
              Loose files, mixed languages, and a .env nobody wants in a prompt.
            </div>
          </div>

          {/* Connector */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-3 lg:flex-col lg:px-0"
          >
            <span className="h-px flex-1 bg-border lg:h-auto lg:w-px" />
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-accent/25 bg-accent/10 px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              loom
              <ArrowDown className="h-3.5 w-3.5 lg:hidden" />
              <ArrowRight className="hidden h-3.5 w-3.5 lg:block lg:rotate-90" />
            </span>
            <span className="h-px flex-1 bg-border lg:h-auto lg:w-px" />
          </div>

          {/* Output */}
          <div className="on-slate flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#272d33] bg-[#14171a] shadow-[0_24px_60px_-38px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-2/60 px-4 py-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-2" aria-hidden="true" />
                context.md
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Output
              </span>
            </div>

            <div className="relative">
              <div className="max-h-[38rem] overflow-hidden px-4 py-4 font-mono text-[11.5px] leading-[1.65] sm:px-5 sm:text-[12.5px]">
                <div className="whitespace-pre font-semibold text-foreground">
                  # Project context
                </div>
                <div className="h-2.5" />
                <div className="whitespace-pre font-semibold text-foreground">
                  ## Directory tree
                </div>
                <div className="h-2.5" />
                <div className="whitespace-pre text-subtle">{'```'}</div>
                <div className="whitespace-pre text-muted-foreground">├── src</div>
                <div className="whitespace-pre text-muted-foreground">│   ├── app.js</div>
                <div className="whitespace-pre text-muted-foreground">│   └── utils.js</div>
                <div className="whitespace-pre text-muted-foreground">├── tests</div>
                <div className="whitespace-pre text-muted-foreground">│   └── app.test.js</div>
                <div className="whitespace-pre text-muted-foreground">├── .env</div>
                <div className="whitespace-pre text-muted-foreground">├── .gitignore</div>
                <div className="whitespace-pre text-muted-foreground">└── package.json</div>
                <div className="whitespace-pre text-subtle">{'```'}</div>
                <div className="h-2.5" />
                <div className="whitespace-pre font-semibold text-foreground">
                  ## Files (6)
                </div>
                <div className="h-2.5" />
                <div className="whitespace-pre font-semibold text-warm">
                  {'## `.env`'}
                </div>
                <div className="h-2.5" />
                <div className="whitespace-pre text-subtle">{'```'}</div>
                <div className="whitespace-pre text-foreground">
                  API_KEY=<span className="rounded bg-warm/15 px-1 text-warm">[REDACTED]</span>
                </div>
                <div className="whitespace-pre text-foreground">
                  DB_PASSWORD=
                  <span className="rounded bg-warm/15 px-1 text-warm">[REDACTED]</span>
                </div>
                <div className="whitespace-pre text-subtle">{'```'}</div>
                <div className="h-2.5" />
                <div className="whitespace-pre font-semibold text-accent">
                  {'## `src/app.js`'}
                </div>
                <div className="h-2.5" />
                <div className="whitespace-pre text-subtle">
                  {'```'}
                  <span className="text-subtle">javascript</span>
                </div>
                <div className="whitespace-pre text-foreground">function startApp() {'{'}</div>
                <div className="whitespace-pre text-foreground">
                  {'  '}console.log(&quot;Application started&quot;);
                </div>
                <div className="whitespace-pre text-foreground">{'}'}</div>
                <div className="whitespace-pre text-subtle">{'```'}</div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface to-transparent"
              />
            </div>

            <div className="border-t border-border px-4 py-3 text-xs leading-relaxed text-subtle sm:px-5">
              One structured Markdown file, with secrets replaced by{' '}
              <code className="font-mono text-warm">[REDACTED]</code> before anything is written.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
