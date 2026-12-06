import { Check } from '@/components/ui/Check'
import { registerRows } from '@/content/sample-data'
import { cn } from '@/lib/cn'

const tile = 'bg-dots flex h-[220px] rounded-lg bg-paper-sunk'

/** Step 1 — PIN with countdown ring. */
export function PinTile({ pin, time }: { pin: string; time: string }) {
  return (
    <div className={cn(tile, 'items-center justify-center gap-[18px]')} aria-hidden="true">
      <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0">
        <circle cx="42" cy="42" r="36" fill="none" stroke="var(--color-rule)" strokeWidth="6" />
        <circle
          cx="42"
          cy="42"
          r="36"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="6"
          strokeDasharray="190 226"
          strokeLinecap="round"
          transform="rotate(-90 42 42)"
        />
        <text
          x="42"
          y="47"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="14"
          fill="var(--color-ink)"
        >
          {time}
        </text>
      </svg>
      <div className="flex gap-1.5">
        {pin.split('').map((d, i) => (
          <span
            key={i}
            className="flex h-11 w-[34px] items-center justify-center rounded-[7px] border border-ink bg-paper-raised font-mono text-[22px]"
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Step 2 — phone check-in screen. */
export function PhoneTile({
  course,
  pin,
  location,
  action,
}: {
  course: string
  pin: string
  location: string
  action: string
}) {
  return (
    <div className={cn(tile, 'items-end justify-center overflow-hidden')} aria-hidden="true">
      <div className="flex h-[196px] w-[170px] flex-col gap-2.5 rounded-t-[22px] border border-b-0 border-ink bg-paper-raised px-3.5 pt-4">
        <span className="block h-1 w-10 self-center rounded-[2px] bg-rule" />
        <p className="m-0 text-xs text-muted">{course}</p>
        <p className="m-0 font-mono text-xl tracking-[0.2em]">{pin}</p>
        <p className="m-0 flex items-center gap-[5px] text-[11px] text-success-text">
          <Check strokeWidth={2} className="size-[11px]" />
          {location}
        </p>
        <span className="rounded-[8px] bg-ink p-[9px] text-center text-[13px] font-medium text-paper">
          {action}
        </span>
      </div>
    </div>
  )
}

/** Step 3 — register rows updating, one flagged. */
export function RegisterTile() {
  return (
    <div className={cn(tile, 'items-center justify-center px-[22px]')} aria-hidden="true">
      <div className="w-full max-w-[280px] overflow-hidden rounded-md border border-rule bg-paper-raised text-[13px]">
        {registerRows.map((row, i) => (
          <div
            key={row.name}
            className={cn(
              'flex justify-between gap-3 px-3.5 py-2.5',
              i < registerRows.length - 1 && 'border-b border-rule-soft',
              row.state === 'updated' && 'bg-ink text-paper',
              row.state === 'flagged' && 'text-accent',
            )}
          >
            <span>{row.name}</span>
            <span className="font-mono">
              {row.from && <span className="text-on-dark-muted">{row.from} → </span>}
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
