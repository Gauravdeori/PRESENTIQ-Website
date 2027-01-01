import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Editorial progressive-disclosure toggle using native <details>.
 * Smoothly expands/collapses via CSS (interpolate-size where supported),
 * works with zero JS, and keeps secondary copy off the initial scroll path.
 */
export function ReadMore({
  label = 'Read more',
  openLabel = 'Show less',
  children,
  className,
  panelClassName,
}: {
  label?: string
  openLabel?: string
  children: ReactNode
  className?: string
  panelClassName?: string
}) {
  return (
    <details className={cn('read-more group', className)}>
      <summary className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-rule bg-paper-raised px-5 py-2.5 font-mono text-xs tracking-[0.06em] text-ink uppercase transition-colors hover:border-ink">
        <span className="group-open:hidden">{label}</span>
        <span className="hidden group-open:inline">{openLabel}</span>
        <span
          aria-hidden="true"
          className="faq-plus inline-flex size-4 items-center justify-center font-mono text-sm leading-none"
        >
          +
        </span>
      </summary>
      <div className={cn('pt-8', panelClassName)}>{children}</div>
    </details>
  )
}

