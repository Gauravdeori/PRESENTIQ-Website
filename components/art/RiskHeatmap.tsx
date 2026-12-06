import type { CSSProperties } from 'react'
import { InViewGroup } from '@/components/ui/InViewGroup'
import { heatBand, heatmap, type HeatBand } from '@/content/sample-data'
import { cn } from '@/lib/cn'

const bandClass: Record<HeatBand, string> = {
  high: 'bg-ink',
  mid: 'bg-mid',
  low: 'bg-accent',
}

function describe() {
  const below: string[] = []
  heatmap.values.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v < 75) below.push(`section ${heatmap.sections[r]} subject ${c + 1} at ${v}%`)
    }),
  )
  return `Sample risk heatmap for ${heatmap.title}: ${heatmap.sections.length} sections by ${
    heatmap.values[0]?.length ?? 0
  } subjects. ${below.length} subject-sections are below 75%: ${below.join(', ')}. All others are at 75% or above.`
}

/** 6 × 12 risk heatmap with legend. Cells pop in on reveal. */
export function RiskHeatmap() {
  const cols = heatmap.values[0]?.length ?? 12
  return (
    <InViewGroup
      as="figure"
      className="m-0 flex flex-col gap-3 rounded-lg border border-rule-soft bg-paper p-4 sm:p-5"
      role="img"
      aria-label={describe()}
    >
      <div className="flex justify-between font-mono text-[11px] text-muted uppercase">
        <span>{heatmap.title}</span>
        <span>{heatmap.subjectsLabel}</span>
      </div>
      <div className="grid grid-cols-[32px_minmax(0,1fr)] items-center gap-2">
        <div className="grid h-full grid-rows-6 gap-[5px] font-mono text-[11px] text-muted">
          {heatmap.sections.map((s) => (
            <span key={s} className="flex items-center">
              {s}
            </span>
          ))}
        </div>
        <div
          className="heat-cells grid gap-[5px]"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {heatmap.values.flatMap((row, r) =>
            row.map((v, c) => {
              const band = heatBand(v)
              return (
                <span
                  key={`${r}-${c}`}
                  className={cn('fade-cell', band !== 'high' && band)}
                  style={{ '--d': `${(r + c) * 22}ms` } as CSSProperties}
                />
              )
            }),
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-4 pl-10 font-mono text-[11px] text-muted">
        {heatmap.legend.map((l) => (
          <span key={l.label} className="flex items-center gap-1.5">
            <span className={cn('inline-block size-[9px] rounded-[2px]', bandClass[l.band])} />
            {l.label}
          </span>
        ))}
      </div>
    </InViewGroup>
  )
}
