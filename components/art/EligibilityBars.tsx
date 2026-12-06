import type { CSSProperties } from 'react'
import { InViewGroup } from '@/components/ui/InViewGroup'
import { classesToRecover, eligibility } from '@/content/sample-data'
import { cn } from '@/lib/cn'

/** Student Eligibility Tracker: per-subject bars with a 75% marker and a recovery line. */
export function EligibilityBars() {
  const t = eligibility.threshold
  return (
    <InViewGroup className="flex flex-col gap-[18px]">
      <ul className="m-0 flex list-none flex-col gap-[18px] p-0">
        {eligibility.subjects.map((s, i) => {
          const pct = Math.round((s.attended / s.held) * 100)
          const atRisk = pct < t
          const recover = classesToRecover(s.attended, s.held, t)
          return (
            <li key={s.name} className="flex flex-col gap-[7px]">
              <div className={cn('flex justify-between gap-3 text-sm', atRisk && 'text-accent')}>
                <span className={cn(atRisk && 'font-medium')}>{s.name}</span>
                <span className="font-mono">
                  {s.attended}/{s.held} · {pct}%
                </span>
              </div>
              <div
                className="relative h-1.5 rounded-[3px] bg-rule-soft"
                role="meter"
                aria-label={`${s.name} attendance`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                aria-valuetext={`${pct}% — ${atRisk ? 'below' : 'above'} the ${t}% threshold`}
              >
                <div
                  className={cn('h-1.5 grow-x rounded-[3px]', atRisk ? 'bg-accent' : 'bg-ink')}
                  style={{ width: `${pct}%`, '--d': `${i * 90}ms` } as CSSProperties}
                />
                <span
                  aria-hidden="true"
                  className="absolute -top-1 block h-3.5 w-0.5 bg-muted"
                  style={{ left: `${t}%` }}
                />
              </div>
              {atRisk && recover > 0 && (
                <p className="m-0 mt-1.5 rounded-[8px] border border-rule-soft bg-paper px-3 py-2.5 text-[13px] text-ink-soft">
                  Attend the next{' '}
                  <strong className="font-semibold text-ink">
                    {recover} {s.name} classes
                  </strong>{' '}
                  to get back to {t}%.
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </InViewGroup>
  )
}
