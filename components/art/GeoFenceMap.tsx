import type { CSSProperties } from 'react'
import { fenceDots } from '@/content/sample-data'
import { cn } from '@/lib/cn'

const BOX = 340
const R = 144
const pct = (n: number) => `${(n / BOX) * 100}%`
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

// Exact point where the outside rejected check-in vector (170,170) → (306,34) hits r=144
const REJECT_ORIGIN = { x: 306, y: 34 }
const REJECT_EDGE = { x: 271.8, y: 68.2 }

/**
 * Architectural hero geo-fence map: classroom floor plan inside Room 204,
 * GPU-only radar pulse ring, mask-free stroke-dashoffset perimeter draw,
 * verified student dots inside, and one blocked check-in path from outside.
 *
 * Dot rings use borders (not box-shadows) to avoid expensive rasterisation
 * on scale-animated elements during first paint.
 */
export function GeoFenceMap({
  label,
  roomLabel,
  roomNumber,
  radius,
  rejectedDistance,
  legend,
  className,
}: {
  label: string
  roomLabel: string
  roomNumber: string
  radius: string
  rejectedDistance: string
  legend: { inside: string; outside: string }
  className?: string
}) {
  return (
    <div
      className={cn(
        'absolute overflow-hidden rounded-[20px] border border-rule bg-paper-sunk/72 bg-lines',
        className,
      )}
    >
      {/* Top-left zone label */}
      <p
        data-part="2"
        className="absolute top-4 left-4 z-10 m-0 flex items-center gap-1.5 rounded-sm border border-rule bg-paper-raised px-[9px] py-[5px] font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase"
      >
        <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-ink" />
        {label}
      </p>

      {/* Main geo-fence + blueprint canvas (safe margins inside 340×340 so nothing clips) */}
      <div className="absolute top-[52%] left-1/2 aspect-square w-[min(368px,calc(100%-24px))] -translate-x-1/2 -translate-y-1/2">
        {/* Pure CSS radar pulse ring (GPU transform + opacity only) */}
        <div
          data-part="2"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[84.7%] -translate-x-1/2 -translate-y-1/2"
        >
          <span
            className="block size-full radar-ring rounded-full border border-ink/25"
            style={delay(700)}
          />
        </div>

        <svg
          viewBox={`0 0 ${BOX} ${BOX}`}
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          {/* Fence zone fill */}
          <circle
            data-part="2"
            cx="170"
            cy="170"
            r={R}
            fill="rgba(17,17,16,0.045)"
          />

          {/* Static subtle dashed fence guide (shows instantly on first paint) */}
          <circle
            data-part="2"
            cx="170"
            cy="170"
            r={R}
            fill="none"
            stroke="rgba(17,17,16,0.2)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Animated crisp fence ring — NO <mask> for faster compositing */}
          <circle
            data-part="2"
            cx="170"
            cy="170"
            r={R}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
            pathLength={100}
            transform="rotate(-90 170 170)"
            className="enter-ring"
            style={delay(220)}
          />

          {/* Inner classroom proximity ring */}
          <circle
            data-part="2"
            cx="170"
            cy="170"
            r="96"
            fill="none"
            stroke="rgba(17,17,16,0.12)"
            strokeWidth="1"
          />

          {/* Subtle cardinal ticks on perimeter */}
          <g data-part="2" stroke="rgba(17,17,16,0.32)" strokeWidth="1.25">
            <line x1="170" y1={170 - R - 5} x2="170" y2={170 - R + 5} />
            <line x1="170" y1={170 + R - 5} x2="170" y2={170 + R + 5} />
            <line x1={170 - R - 5} y1="170" x2={170 - R + 5} y2="170" />
            <line x1={170 + R - 5} y1="170" x2={170 + R + 5} y2="170" />
          </g>

          {/* 20 m radius caliper */}
          <g data-part="2">
            <line
              x1="234"
              y1="170"
              x2={170 + R}
              y2="170"
              stroke="var(--color-ink)"
              strokeWidth="1.25"
              pathLength={100}
              className="enter-line"
              style={delay(480)}
            />
            <polyline
              points={`${170 + R - 6},166 ${170 + R},170 ${170 + R - 6},174`}
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Rejected check-in trajectory: blocked straight at the 20 m boundary */}
          <g data-part="3">
            <line
              x1={REJECT_ORIGIN.x}
              y1={REJECT_ORIGIN.y}
              x2={REJECT_EDGE.x}
              y2={REJECT_EDGE.y}
              stroke="var(--color-accent)"
              strokeWidth="1.75"
              strokeDasharray="4 4"
              className="enter-dash"
              style={delay(760)}
            />
          </g>
        </svg>

        {/* 20 m radius badge */}
        <span
          data-part="2"
          className="absolute rounded-xs bg-ink px-1.5 py-0.5 font-mono text-[11px] leading-none text-paper"
          style={{ left: pct(258), top: pct(148) }}
        >
          {radius}
        </span>

        {/* Outside distance tag beside the blocked vector */}
        <span
          data-part="3"
          className="absolute -translate-x-1/2 rounded-xs border border-accent/40 bg-paper-raised px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium text-accent enter-pop"
          style={{ left: pct(302), top: pct(56), ...delay(820) }}
        >
          {rejectedDistance}
        </span>

        {/* Room 204 architectural floor plan */}
        <div
          data-part="1 2"
          className="absolute flex flex-col items-center justify-center rounded-sm border border-ink bg-paper-raised enter-pop"
          style={{
            left: pct(106),
            top: pct(124),
            width: pct(128),
            height: pct(92),
            ...delay(120),
          }}
        >
          {/* Minimal classroom blueprint: podium, desk rows, doorway arc */}
          <svg
            viewBox="0 0 128 92"
            className="pointer-events-none absolute inset-0 size-full text-rule"
            aria-hidden="true"
          >
            {/* Teacher podium / beacon desk */}
            <rect x="46" y="7" width="36" height="6" rx="1.5" fill="var(--color-ink)" opacity="0.16" />
            <circle cx="64" cy="10" r="2" fill="var(--color-ink)" opacity="0.55" />
            {/* Desk rows */}
            <rect x="12" y="24" width="22" height="7" rx="1" fill="currentColor" opacity="0.45" />
            <rect x="94" y="24" width="22" height="7" rx="1" fill="currentColor" opacity="0.45" />
            <rect x="12" y="42" width="22" height="7" rx="1" fill="currentColor" opacity="0.45" />
            <rect x="94" y="42" width="22" height="7" rx="1" fill="currentColor" opacity="0.45" />
            <rect x="12" y="60" width="22" height="7" rx="1" fill="currentColor" opacity="0.45" />
            <rect x="94" y="60" width="22" height="7" rx="1" fill="currentColor" opacity="0.45" />
            {/* Doorway opening + swing arc at bottom */}
            <line x1="52" y1="92" x2="76" y2="92" stroke="var(--color-paper-raised)" strokeWidth="3" />
            <path d="M 52 91 A 14 14 0 0 1 66 77" fill="none" stroke="var(--color-mid)" strokeWidth="1" />
          </svg>
          <span className="relative z-10 font-mono text-[10px] tracking-[0.06em] text-muted uppercase">
            {roomLabel}
          </span>
          <span className="relative z-10 text-[clamp(18px,4vw,22px)] leading-tight font-semibold tracking-[-0.02em]">
            {roomNumber}
          </span>
        </div>

        {/* Checked-in student dots inside the 20 m fence */}
        {fenceDots.map((dot, i) => (
          <span
            key={`${dot.x}-${dot.y}`}
            data-part="2"
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: pct(dot.x), top: pct(dot.y) }}
          >
            {dot.verified ? (
              <span className="relative flex size-[18px] items-center justify-center enter-pop" style={delay(500 + i * 28)}>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 live-ping rounded-full border border-success"
                />
                <span className="block size-[14px] rounded-full border-[3px] border-paper-sunk bg-success bg-clip-padding" />
              </span>
            ) : (
              <span
                className="block size-[15px] enter-pop rounded-full border-[3px] border-paper-sunk bg-ink bg-clip-padding"
                style={delay(460 + i * 28)}
              />
            )}
          </span>
        ))}

        {/* Blocked X barrier marker right on the 20 m fence perimeter */}
        <span
          data-part="3"
          aria-hidden="true"
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: pct(REJECT_EDGE.x), top: pct(REJECT_EDGE.y) }}
        >
          <span
            className="flex size-5 enter-pop items-center justify-center rounded-full border-[1.75px] border-accent bg-paper-raised text-accent"
            style={delay(820)}
          >
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5l5 5m0-5l-5 5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </span>

        {/* The rejected check-in dot outside the fence */}
        <span
          data-part="3"
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: pct(REJECT_ORIGIN.x), top: pct(REJECT_ORIGIN.y) }}
        >
          <span
            className="block size-[19px] enter-pop rounded-full border-4 border-[rgba(194,59,18,0.18)] bg-accent bg-clip-padding"
            style={delay(720)}
          />
        </span>
      </div>

      {/* Compact legend pill (bottom-right, clear of PinCard) */}
      <div
        data-part="2 3"
        className="absolute right-3 bottom-3 z-10 hidden items-center gap-3 rounded-sm border border-rule bg-paper-raised/95 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-ink-soft uppercase sm:flex"
      >
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="inline-block size-2 rounded-full bg-ink" />
          {legend.inside}
        </span>
        <span className="flex items-center gap-1.5 text-accent">
          <span aria-hidden="true" className="inline-block size-2 rounded-full bg-accent" />
          {legend.outside}
        </span>
      </div>
    </div>
  )
}
