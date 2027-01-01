'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { inView, prefersReducedMotion } from '@/lib/motion'

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * Renders the final value on the server. On the client, if the number is
 * still below the fold, it resets to zero and counts up when it scrolls in.
 * An invisible copy of the final string reserves the width, so nothing moves.
 */
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  className,
}: {
  value: number
  prefix?: string
  suffix?: string
  locale?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale])
  const format = (n: number) => `${prefix}${nf.format(n)}${suffix}`

  useEffect(() => {
    const el = ref.current
    if (!el || value === 0 || prefersReducedMotion()) return
    if (el.getBoundingClientRect().top <= window.innerHeight) return
    setDisplay(0)
    let frame = 0
    const stop = inView(
      el,
      () => {
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1100)
          setDisplay(Math.round(easeOut(t) * value))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { margin: '0px 0px -10% 0px' },
    )
    return () => {
      stop()
      cancelAnimationFrame(frame)
    }
  }, [value])

  const final = format(value)
  return (
    <span ref={ref} className={className} style={{ display: 'inline-grid' }}>
      <span aria-hidden="true" style={{ gridArea: '1 / 1', visibility: 'hidden' }}>
        {final}
      </span>
      <span aria-hidden="true" style={{ gridArea: '1 / 1', textAlign: 'left' }}>
        {format(display)}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  )
}
