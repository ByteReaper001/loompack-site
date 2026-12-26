import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { commandRows, siteConfig } from '@/lib/site'

export function Commands() {
  return (
    <section id="commands" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              Commands
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
              One CLI. Multiple workflows.
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              Every option below comes from <code className="font-mono text-sm text-foreground">loom --help</code>{' '}
              in v{siteConfig.version}. Flags can be combined in any order.
            </p>
          </div>

          <Link
            href="/docs/cli-reference"
            className="focus-ring group inline-flex w-fit items-center gap-1.5 rounded text-sm text-accent transition-colors hover:text-foreground"
          >
            Full CLI reference
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.4),0_28px_60px_-44px_rgba(0,0,0,0.8)]">
          <div
            className="overflow-x-auto"
            role="region"
            aria-label="Commands table"
            tabIndex={0}
          >
            <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                loom command-line options, descriptions, and example usage
              </caption>
              <thead>
                <tr className="border-b border-border bg-surface-2">
                  <th
                    scope="col"
                    className="px-5 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-subtle"
                  >
                    Command
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-subtle"
                  >
                    Description
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-subtle"
                  >
                    Usage
                  </th>
                </tr>
              </thead>
              <tbody>
                {commandRows.map((row) => (
                  <tr
                    key={row.command}
                    className="border-b border-border transition-colors last:border-0 hover:bg-surface-2/70"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 align-top font-mono text-[13px] text-foreground">
                      {row.command}
                    </td>
                    <td className="px-5 py-3.5 align-top leading-relaxed text-muted-foreground">
                      {row.description}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 align-top font-mono text-[12.5px] text-accent">
                      {row.usage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Interactive-only commands such as{' '}
          <code className="font-mono text-[13px] text-foreground">exit</code>,{' '}
          <code className="font-mono text-[13px] text-foreground">quit</code>, and{' '}
          <code className="font-mono text-[13px] text-foreground">clear</code> are handled by the
          menu. Argument rules and exit codes are documented in the{' '}
          <Link
            href="/docs/cli-reference"
            className="focus-ring rounded text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
          >
            CLI reference
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
