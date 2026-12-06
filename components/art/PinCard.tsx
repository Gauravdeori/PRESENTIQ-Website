import type { CSSProperties } from 'react'
import { LiveDot } from '@/components/ui/Tag'
import { cn } from '@/lib/cn'
import { PinCountdown } from './PinCountdown'

/** Live PIN session card (hero). */
export function PinCard({
  status,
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
      className={cn(
        'flex flex-col gap-4 rounded-[16px] border border-rule bg-paper-raised p-[22px] shadow-float-lg',
        className,
      )}
      style={style}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="m-0 flex items-center gap-[7px] font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            <LiveDot />
            {status}
          </p>
          <p className="m-0 mt-1.5 text-[17px] leading-snug font-semibold tracking-[-0.02em]">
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
            className="flex h-[58px] flex-1 items-center justify-center rounded-[9px] border border-ink font-mono text-[30px] font-medium"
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
