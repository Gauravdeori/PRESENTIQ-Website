'use client'

import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

function mmss(total: number) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/** Live PIN timer: counts down once a second and restarts at 5:00. Static under reduced motion. */
export function PinCountdown({
  startSeconds,
  lifetimeSeconds,
  label,
  location,
}: {
  startSeconds: number
  lifetimeSeconds: number
  label: string
  location: string
}) {
  const [left, setLeft] = useState(startSeconds)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = window.setInterval(() => {
      setLeft((v) => (v <= 0 ? lifetimeSeconds : v - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [lifetimeSeconds])

  const ratio = left / lifetimeSeconds
  return (
    <div className="flex flex-col gap-[7px]">
      <div className="flex justify-between gap-3 font-mono text-xs text-ink-soft">
        <span>
          {label} {mmss(left)}
        </span>
        <span>{location}</span>
      </div>
      <div className="h-1 overflow-hidden rounded-[2px] bg-rule-soft">
        <div
          className="h-1 origin-left rounded-[2px] bg-ink transition-transform duration-1000 ease-linear"
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>
    </div>
  )
}
