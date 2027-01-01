import type { CSSProperties } from 'react'
import { LiveDot } from '@/components/ui/Tag'
import { cn } from '@/lib/cn'
import { PinCountdown } from './PinCountdown'

/** Live PIN session card (hero). */
export function PinCard({
  status,
  mode,
  course,
  present,
  enrolled,
  presentLabel,
  pin,
  expiresLabel,
  expiresSeconds,
  lifetimeSeconds,
  location,
  className,
  style,
}: {
  status: string
  mode?: string
  course: string
  present: number
  enrolled: number
  presentLabel: string
  pin: string
  expiresLabel: string
  expiresSeconds: number
  lifetimeSeconds: number
  location: string
  className?: string
  style?: CSSProperties
}) {
  return (
    <div
      data-part="1"
      data-focus-ring="1"
      className={cn(
        'flex flex-col gap-3.5 rounded-[16px] border border-rule bg-paper-raised p-5 shadow-float-lg',
        className,
      )}
      style={style}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="m-0 flex flex-wrap items-center gap-[7px] font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            <span className="relative inline-flex size-[7px] shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 live-ping rounded-full bg-success"
              />
              <LiveDot />
            </span>
            {status}
            {mode && (
              <span className="rounded-xs border border-rule bg-paper-sunk px-1.5 py-0.5 text-[10px] tracking-[0.06em] text-ink-soft">
                {mode}
              </span>
            )}
          </p>
          <p className="m-0 mt-1.5 text-[16px] leading-snug font-semibold tracking-[-0.02em] sm:text-[17px]">
            {course}
          </p>
        </div>
        <p className="m-0 text-right font-mono text-[13px] leading-snug">
          {present}/{enrolled}
          <br />
          <span className="text-[11px] text-muted uppercase">{presentLabel}</span>
        </p>
      </div>
      <div className="flex gap-2">
        {pin.split('').map((digit, i) => (
          <span
            key={i}
            className="flex h-[54px] flex-1 items-center justify-center rounded-[9px] border border-ink bg-paper/40 font-mono text-[28px] font-medium sm:h-[58px] sm:text-[30px]"
          >
            {digit}
          </span>
        ))}
      </div>
      <PinCountdown
        startSeconds={expiresSeconds}
        lifetimeSeconds={lifetimeSeconds}
        label={expiresLabel}
        location={location}
      />
    </div>
  )
}
