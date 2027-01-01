'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { prefersReducedMotion } from '@/lib/motion'

export type HeroStep = {
  id: string
  number: string
  label: string
  detail: string
}

const CYCLE_MS = 3400
const INITIAL_DELAY_MS = 1600

/**
 * Interactive, self-explanatory hero stage wrapper.
 * Renders all visuals at full clarity on initial SSR paint (data-stage="0"),
 * then calmly cycles through the 3 steps once the entrance animation finishes.
 * Hovering, clicking, or focusing any step spotlights the matching elements.
 * Pauses automatically off-screen, in hidden tabs, or under reduced motion.
 */
export function HeroStage({
  steps,
  ariaLabel,
  children,
}: {
  steps: readonly HeroStep[]
  ariaLabel: string
  children: ReactNode
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<string>('0')
  const [manual, setManual] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inViewport, setInViewport] = useState(true)
  const [tabHidden, setTabHidden] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setInViewport(Boolean(entry?.isIntersecting)),
      { threshold: 0.1 },
    )
    observer.observe(el)

    const onVisibility = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const paused = hovered || focused || !inViewport || tabHidden

  useEffect(() => {
    if (paused || manual || prefersReducedMotion()) return

    const delay = stage === '0' ? INITIAL_DELAY_MS : CYCLE_MS
    const id = window.setTimeout(() => {
      setStage((prev) => {
        const idx = steps.findIndex((s) => s.id === prev)
        const next = idx === -1 ? 0 : (idx + 1) % steps.length
        return steps[next]?.id ?? '1'
      })
    }, delay)

    return () => window.clearTimeout(id)
  }, [stage, paused, manual, steps])

  const selectStep = (id: string) => {
    if (manual && stage === id) {
      setManual(false)
      setStage('0')
      return
    }
    setManual(true)
    setStage(id)
  }

  return (
    <div
      ref={rootRef}
      data-stage={stage}
      data-paused={paused ? 'true' : 'false'}
      data-manual={manual ? 'true' : 'false'}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false)
      }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
      }}
      className="hero-stage flex flex-col gap-3.5"
    >
      <div role="img" aria-label={ariaLabel} className="relative h-[480px] sm:h-[520px] md:h-[560px]">
        {children}
      </div>

      {/* Self-explanatory 3-step interactive story rail */}
      <div
        role="group"
        aria-label="How this check-in works"
        className="grid grid-cols-3 gap-2 enter-rise"
        style={{ '--d': '920ms' } as CSSProperties}
      >
        {steps.map((step) => {
          const active = stage === step.id
          const isAlert = step.id === '3'
          return (
            <button
              key={step.id}
              type="button"
              data-active={active ? 'true' : 'false'}
              aria-pressed={active}
              onClick={() => selectStep(step.id)}
              onFocus={() => setStage(step.id)}
              className={cn(
                'hero-step relative flex cursor-pointer flex-col gap-0.5 overflow-hidden rounded-[10px] border bg-paper-raised px-2.5 py-2.5 text-left transition-colors sm:px-3.5 sm:py-3',
                active
                  ? isAlert
                    ? 'border-accent'
                    : 'border-ink'
                  : 'border-rule hover:border-ink/50',
              )}
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase sm:text-[11px]">
                <span
                  className={cn(
                    active
                      ? isAlert
                        ? 'text-accent'
                        : 'text-ink'
                      : 'text-muted',
                  )}
                >
                  {step.number}
                </span>
                <span
                  className={cn(
                    'truncate font-medium',
                    active && isAlert ? 'text-accent' : 'text-ink',
                  )}
                >
                  {step.label}
                </span>
              </div>
              <span className="hidden truncate text-[12px] leading-snug text-muted sm:block">
                {step.detail}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'hero-step-bar absolute inset-x-0 bottom-0 h-[2px]',
                  isAlert ? 'bg-accent' : 'bg-ink',
                )}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
