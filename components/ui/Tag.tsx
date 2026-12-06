import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'outline' | 'ink' | 'paper' | 'accent'

const tones: Record<Tone, string> = {
  outline: 'border border-rule bg-paper-raised text-ink-soft',
  ink: 'bg-ink text-paper',
  paper: 'bg-paper text-ink',
  accent: 'bg-accent text-paper',
}

/** Small mono label: PILOT, RECOMMENDED, IN DEVELOPMENT, GEO-FENCE… */
export function Tag({
  children,
  tone = 'outline',
  className,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[5px] px-[9px] py-[5px] font-mono text-[11px] leading-none tracking-[0.08em] uppercase',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Green "live" dot — the only use of the success colour. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-[7px] shrink-0 rounded-full bg-success', className)}
    />
  )
}
