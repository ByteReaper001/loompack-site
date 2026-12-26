'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { RotateCcw } from 'lucide-react'

import { siteConfig } from '@/lib/site'

const LOGO_ROWS = [
  ' ╭───────────╮',
  ' │  ◆  ─  ◆  │',
  ' ├───────────┤',
  ' ╰─╲╱╲╱╲╱╲╱──╯',
]

const LOOM_ART = [
  '██╗      ██████╗  ██████╗ ███╗   ███╗',
  '██║     ██╔═══██╗██╔═══██╗████╗ ████║',
  '██║     ██║   ██║██║   ██║██╔████╔██║',
  '██║     ██║   ██║██║   ██║██║╚██╔╝██║',
  '███████╗╚██████╔╝╚██████╔╝██║ ╚═╝ ██║',
  '╚══════╝ ╚═════╝  ╚═════╝ ╚═╝     ╚═╝',
]

const PACK_ART = [
  '██████╗  █████╗  ██████╗██╗  ██╗',
  '██╔══██╗██╔══██╗██╔════╝██║ ██╔╝',
  '██████╔╝███████║██║     █████╔╝ ',
  '██╔═══╝ ██╔══██║██║     ██╔═██╗ ',
  '██║     ██║  ██║╚██████╗██║  ██╗',
  '╚═╝     ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝',
]

const MENU_ITEMS = [
  { label: 'Pack the whole project', active: true },
  { label: 'Pack only changed files', active: false },
  { label: 'Show top 5 largest files', active: false },
  { label: 'Show the file tree', active: false },
  { label: 'Quit', active: false },
]

const SPINNER_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']

type ScriptItem = {
  key: string
  wait: number
  content: ReactNode
  hideAtStep?: number
  mobileHidden?: boolean
}

function Spinner({ label }: { label: string }) {
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => setFrame((value) => (value + 1) % SPINNER_FRAMES.length), 80)
    return () => clearInterval(timer)
  }, [])

  return (
    <span className="whitespace-pre text-term-command">
      {SPINNER_FRAMES[frame]} {label}
    </span>
  )
}

function buildScript(): ScriptItem[] {
  const items: ScriptItem[] = []
  const push = (key: string, wait: number, content: ReactNode, mobileHidden = false) =>
    items.push({ key, wait, content, mobileHidden })

  push(
    'prompt',
    550,
    <div className="whitespace-pre">
      <span className="text-subtle">~/my-project</span>
      <span className="text-subtle"> $ </span>
      <span className="text-foreground">loom</span>
    </div>,
    true,
  )
  push('blank-1', 90, <div className="h-3" />, true)

  LOGO_ROWS.forEach((row, index) =>
    push(`logo-${index}`, 70, <div className="whitespace-pre text-term-logo">{row}</div>, true),
  )
  push('blank-2', 110, <div className="h-3" />, true)

  LOOM_ART.forEach((row, index) =>
    push(
      `art-${index}`,
      70,
      <div className="whitespace-pre font-semibold">
        <span className="text-term-title">{row}</span>
        <span className="hidden text-term-ctx sm:inline">  {PACK_ART[index]}</span>
      </div>,
    ),
  )
  push('blank-3', 130, <div className="h-3" />)

  push(
    'tagline',
    100,
    <div className="whitespace-pre-wrap text-term-tagline">
      v{siteConfig.version} . Local-First . Zero-Config. Redacts credentials
    </div>,
  )
  push(
    'description',
    150,
    <div className="whitespace-pre-wrap text-term-muted">
      Local-first CLI that turns your codebase into LLM-ready context
    </div>,
  )
  push('blank-4', 140, <div className="h-3" />)

  push(
    'question',
    180,
    <div className="font-semibold text-term-title">What do you want to do with this project?</div>,
  )

  MENU_ITEMS.forEach((item, index) =>
    push(
      `menu-${index}`,
      65,
      <div className="whitespace-pre">
        {item.active ? (
          <span className="font-semibold text-term-title">{'▶ '}{item.label}</span>
        ) : (
          <span className="text-foreground">{'  '}{item.label}</span>
        )}
      </div>,
    ),
  )
  push('blank-5', 110, <div className="h-3" />)

  push(
    'input',
    80,
    <div className="my-1 flex h-7 w-full items-center rounded-lg border border-term-command/40 bg-term-command/[0.06] px-2.5">
      <span className="whitespace-pre font-semibold text-term-command">loom ❯ </span>
      <span className="motion-safe:animate-pulse text-term-command">▌</span>
    </div>,
  )
  push(
    'hint',
    520,
    <div className="whitespace-pre-wrap text-subtle">
      ↑↓ choose · Tab fill · ↵ run · Esc clear · type exit to quit
    </div>,
  )

  push(
    'spinner',
    950,
    <div className="mt-1">
      <Spinner label="Pack the whole project..." />
    </div>,
  )

  push(
    'result',
    0,
    <div className="mt-1 w-fit min-w-[14rem] max-w-full rounded-lg border border-term-command/40 bg-term-command/[0.06] px-3 py-1.5">
      <div className="font-semibold text-term-title">▸ Pack the whole project</div>
      <div className="text-foreground">Wrote context.md (12 files)</div>
    </div>,
  )

  const spinner = items.find((item) => item.key === 'spinner')
  const resultIndex = items.findIndex((item) => item.key === 'result')
  if (spinner) spinner.hideAtStep = resultIndex + 1

  return items
}

const SCRIPT = buildScript()

export function HeroTerminal() {
  const [step, setStep] = useState(0)
  const [runId, setRunId] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setStep(SCRIPT.length)
      return undefined
    }

    let cancelled = false
    let timer: ReturnType<typeof setTimeout>
    let current = 0

    setStep(0)

    const advance = () => {
      if (cancelled) return
      current += 1
      setStep(current)
      if (current < SCRIPT.length) {
        timer = setTimeout(advance, SCRIPT[current - 1].wait)
      }
    }

    timer = setTimeout(advance, 400)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [runId])

  useEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollTop = element.scrollHeight
  }, [step])

  return (
    <figure className="relative mx-auto w-full max-w-3xl">
      <div className="on-slate overflow-hidden rounded-xl border border-[#272d33] bg-[#14171a] shadow-[0_34px_90px_-38px_rgba(0,0,0,0.8),0_24px_70px_-40px_rgba(20,184,166,0.35)]">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-border bg-surface-2/80 px-4 py-2.5">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-traffic-red shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2),0_0_10px_-2px_color-mix(in_oklab,var(--traffic-red)_70%,transparent)]" />
            <span className="h-3 w-3 rounded-full bg-traffic-yellow shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2),0_0_10px_-2px_color-mix(in_oklab,var(--traffic-yellow)_70%,transparent)]" />
            <span className="h-3 w-3 rounded-full bg-traffic-green shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2),0_0_10px_-2px_color-mix(in_oklab,var(--traffic-green)_70%,transparent)]" />
          </div>
          <span className="truncate text-center font-mono text-[11px] text-subtle">
            ~/my-project — loom
          </span>
          <button
            type="button"
            onClick={() => setRunId((value) => value + 1)}
            aria-label="Replay terminal animation"
            className="focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Replay
          </button>
        </div>

        <div
          ref={scrollRef}
          aria-hidden="true"
          className="terminal-scroll h-[32rem] overflow-y-auto px-4 py-4 font-mono text-[11px] leading-[1.7] sm:h-[39.5rem] sm:px-6 sm:py-5 sm:text-[12.5px]"
        >
          {SCRIPT.map((item, index) => {
            if (index >= step) return null
            if (item.hideAtStep !== undefined && step >= item.hideAtStep) return null
            return (
              <div key={item.key} className={item.mobileHidden ? 'hidden sm:block' : undefined}>
                {item.content}
              </div>
            )
          })}
        </div>
      </div>

      <figcaption className="sr-only">
        Terminal demonstration of the loompack CLI. Running loom opens an interactive menu with
        the options Pack the whole project, Pack only changed files, Show top 5 largest files,
        Show the file tree, and Quit. Choosing Pack the whole project prints the result Wrote
        context.md (12 files).
      </figcaption>
    </figure>
  )
}
