'use client'

import Link from 'next/link'
import { Accordion } from '@base-ui/react/accordion'
import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

import { siteConfig } from '@/lib/site'

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: 'Does loompack send my code anywhere?',
    answer: (
      <p>
        No. Everything runs locally on your machine. loompack does not upload your source code to
        external servers.
      </p>
    ),
  },
  {
    question: 'Which AI tools can I use the output with?',
    answer: (
      <p>
        Any AI tool that accepts plain text or Markdown. The generated context file can be pasted
        or attached wherever supported.
      </p>
    ),
  },
  {
    question: 'Why is my secret not redacted?',
    answer: (
      <p>
        Secret detection uses predefined patterns, so unusual formats may not be recognized.
        Review <code className="font-mono text-[13px] text-foreground">context.md</code> before
        sharing, and consider{' '}
        <a
          href={siteConfig.issuesUrl}
          target="_blank"
          rel="noreferrer"
          className="focus-ring rounded text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          filing an issue
        </a>{' '}
        with a sanitized example. The supported patterns are listed in{' '}
        <Link
          href="/docs/secret-redaction"
          className="focus-ring rounded text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          Secret Redaction
        </Link>
        .
      </p>
    ),
  },
  {
    question: "Why does my terminal say 'loom is not recognized'?",
    answer: (
      <p>
        Your npm global installation directory may not be included in your system PATH. The{' '}
        <Link
          href="/docs/troubleshooting#loom-is-not-recognized"
          className="focus-ring rounded text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          troubleshooting guide
        </Link>{' '}
        walks through the fix for macOS, Linux, and Windows.
      </p>
    ),
  },
]

const linkInAnswer =
  'focus-ring rounded text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent'

export function Faq() {
  return (
    <section id="faq" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">FAQ</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
              Questions, answered.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Short answers to the things developers ask first. The{' '}
              <Link href="/docs" className={linkInAnswer}>
                documentation
              </Link>{' '}
              goes deeper.
            </p>
          </div>

          <Accordion.Root className="border-t border-border">
            {faqs.map((faq, index) => (
              <Accordion.Item key={faq.question} value={index} className="border-b border-border">
                <Accordion.Header>
                  <Accordion.Trigger className="focus-ring group flex w-full items-center justify-between gap-6 rounded-sm py-5 text-left text-[15px] font-medium text-foreground transition-colors hover:text-accent sm:text-base">
                    {faq.question}
                    <Plus
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[panel-open]:rotate-45 group-data-[panel-open]:text-accent"
                      aria-hidden="true"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel className="pb-5 pr-8 text-[15px] leading-relaxed text-muted-foreground data-[open]:animate-in data-[open]:fade-in-0 data-[open]:slide-in-from-top-1">
                  {faq.answer}
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  )
}
