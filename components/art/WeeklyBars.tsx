import type { CSSProperties } from 'react'
import { InViewGroup } from '@/components/ui/InViewGroup'
import { sampleLabel, weekly } from '@/content/sample-data'
import { cn } from '@/lib/cn'

const HEIGHT = 200

/** Weekly attendance bars with a dashed 75% line; weeks below it in accent-on-dark. */
export function WeeklyBars() {
  const span = weekly.ceiling - weekly.floor
  const toPx = (v: number) => ((v - weekly.floor) / span) * HEIGHT
  const below = weekly.values
    .map((v, i) => ({ v, week: i + 1 }))
    .filter((d) => d.v < weekly.threshold)
  const alt = `${sampleLabel} chart, ${weekly.title}, weeks 1 to ${weekly.values.length}: ${weekly.values
    .map((v, i) => `week ${i + 1} ${v}%`)
    .join(
      ', ',
    )}. Below ${weekly.threshold}% in weeks ${below.map((d) => d.week).join(', ')}. ${weekly.note}.`

  return (
    <figure className="m-0 flex flex-col gap-4 rounded-2xl border border-rule-dark bg-ink-raised p-5 sm:p-7">
      <figcaption className="flex justify-between gap-4 font-mono text-xs text-on-dark-muted">
        <span>{weekly.title}</span>
        <span>{sampleLabel}</span>
      </figcaption>
      <InViewGroup
        className="relative flex items-end gap-1 border-b border-rule-darker sm:gap-1.5"
        role="img"
        aria-label={alt}
      >
        <div style={{ height: HEIGHT }} aria-hidden="true" className="w-0" />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 border-t border-dashed border-on-dark-muted"
          style={{ bottom: toPx(weekly.threshold) }}
        />
        <span
          aria-hidden="true"
          className="absolute right-0 font-mono text-[11px] text-on-dark-muted"
          style={{ bottom: toPx(weekly.threshold) + 6 }}
        >
          {weekly.threshold}%
        </span>
        {weekly.values.map((v, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={cn(
              'block flex-1 grow-y rounded-t-[3px]',
              v < weekly.threshold ? 'bg-accent-on-dark' : 'bg-on-dark-bar',
            )}
            style={{ height: toPx(v), '--d': `${i * 50}ms` } as CSSProperties}
          />
        ))}
      </InViewGroup>
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-on-dark-muted">
        <span>{weekly.startLabel}</span>
        <span className="order-last w-full text-center text-accent-on-dark sm:order-none sm:w-auto">
          {weekly.note}
        </span>
        <span>{weekly.endLabel}</span>
      </div>
    </figure>
  )
}
