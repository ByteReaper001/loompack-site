import Link from 'next/link'

import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn('h-7 w-7', className)}
    >
      <rect
        x="2.75"
        y="2.75"
        width="22.5"
        height="22.5"
        rx="6.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7.5 20.25 10 16.5l2.5 3.75L15 16.5l2.5 3.75L20.5 16.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11.25 10.1 13 8.35l1.75 1.75L13 11.85z" fill="currentColor" />
      <path
        d="M15.9 10.1h1.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="19.6" cy="10.1" r="1.05" fill="currentColor" />
    </svg>
  )
}

export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn('h-5 w-5', className)}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  )
}

export function SiteLogo({
  className,
  onClick,
}: {
  className?: string
  onClick?: () => void
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="loompack home"
      className={cn(
        'focus-ring inline-flex items-center gap-2 rounded-md text-foreground transition-opacity hover:opacity-90',
        className,
      )}
    >
      <LogoMark className="h-6 w-6 text-accent" />
      <span className="font-mono text-[16px] font-semibold leading-none tracking-tight">
        loompack
      </span>
    </Link>
  )
}
