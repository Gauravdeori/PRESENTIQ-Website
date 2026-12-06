import type { CSSProperties } from 'react'
import { fenceDots } from '@/content/sample-data'
import { cn } from '@/lib/cn'

const BOX = 340
const pct = (n: number) => `${(n / BOX) * 100}%`
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/**
 * Dot rings are drawn with borders, not box-shadows: ring shadows on
 * scale-animated dots were the single most expensive thing to rasterise on
 * load in software-rendered Chrome (it cost about 15 Lighthouse points).
 *
 * Geo-fence map panel: line grid, dashed fence ring that draws itself,
 * Room 204 block, student dots inside, one rejected dot outside.
 * Decorative — the hero wraps it with a text alternative.
 */
export function GeoFenceMap({
  label,
  roomLabel,
  roomNumber,
  radius,
  className,
}: {
  label: string
  roomLabel: string
  roomNumber: string
  radius: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'absolute overflow-hidden rounded-[20px] border border-rule bg-paper-sunk bg-lines',
        className,
      )}
    >
      <p className="absolute top-[18px] left-5 m-0 rounded-sm border border-rule bg-paper-raised px-[9px] py-[5px] font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
        {label}
      </p>

      {/* Fence: scales with the panel so it never overflows at 360px */}
      <div className="absolute top-1/2 left-1/2 aspect-square w-[min(340px,calc(100%-56px))] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 340 340" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <mask id="fence-draw">
              <circle
                cx="170"
                cy="170"
                r="169.25"
                fill="none"
                stroke="white"
                strokeWidth="6"
                pathLength={100}
                transform="rotate(-90 170 170)"
                className="enter-ring"
                style={delay(300)}
              />
            </mask>
          </defs>
          <circle cx="170" cy="170" r="169.25" fill="rgba(17,17,16,0.045)" />
          <circle
            cx="170"
            cy="170"
            r="169.25"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            mask="url(#fence-draw)"
          />
          <circle cx="170" cy="170" r="109.25" fill="none" stroke="rgba(17,17,16,0.14)" />
          <line x1="170" y1="170" x2="340" y2="170" stroke="var(--color-ink)" />
        </svg>

        <span
          className="absolute rounded-xs bg-ink px-1.5 py-0.5 font-mono text-[11px] text-paper"
          style={{ left: pct(280), top: pct(150) }}
        >
          {radius}
        </span>

        <div
          className="absolute flex flex-col items-center justify-center gap-0.5 rounded-sm border border-ink bg-paper-raised"
          style={{ left: pct(100), top: pct(122), width: pct(140), height: pct(96) }}
        >
          <span className="font-mono text-[11px] text-muted uppercase">{roomLabel}</span>
          <span className="text-[clamp(17px,4.5vw,22px)] font-semibold tracking-[-0.02em]">
            {roomNumber}
          </span>
        </div>

        {fenceDots.map((dot, i) => (
          <span
            key={`${dot.x}-${dot.y}`}
            className="absolute -mt-[3px] -ml-[3px] block size-[17px] enter-pop rounded-full border-[3px] border-paper-sunk bg-ink bg-clip-padding"
            style={{ left: pct(dot.x), top: pct(dot.y), ...delay(1000 + i * 45) }}
          />
        ))}
      </div>

      {/* The one check-in from outside the fence */}
      <span
        className="absolute top-[17%] right-[13%] -mt-1 -mr-1 block size-5 enter-pop rounded-full border-4 border-[rgba(194,59,18,0.18)] bg-accent bg-clip-padding"
        style={delay(1550)}
      />
    </div>
  )
}
