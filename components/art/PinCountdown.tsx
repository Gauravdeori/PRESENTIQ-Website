'use client'

import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

function mmss(total: number) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Live PIN timer: counts down once a second and restarts at 5:00.
 * Pauses automatically when off-screen, in a background tab, or under reduced motion.
 */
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
  const ref = useRef<HTMLDivElement>(null)
  const [left, setLeft] = useState(startSeconds)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let inViewport = true
    let id: number | null = null

    const stop = () => {
      if (id !== null) {
        window.clearInterval(id)
        id = null
      }
    }

    const start = () => {
      if (id !== null || !inViewport || document.hidden) return
      id = window.setInterval(() => {
        setLeft((v) => (v <= 0 ? lifetimeSeconds : v - 1))
      }, 1000)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewport = Boolean(entry?.isIntersecting)
        if (inViewport) start()
        else stop()
      },
      { threshold: 0.05 },
    )
    observer.observe(el)

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    start()
    return () => {
      stop()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [lifetimeSeconds])

  const ratio = left / lifetimeSeconds
  return (
    <div ref={ref} className="flex flex-col gap-[7px]">
      <div className="flex justify-between gap-3 font-mono text-xs text-ink-soft">
        <span aria-live="off">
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
