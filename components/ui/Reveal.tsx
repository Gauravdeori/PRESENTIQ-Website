'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { VIEW_MARGIN, inView, revealElement } from '@/lib/motion'

type Tag = 'div' | 'li' | 'ul' | 'ol' | 'section' | 'header' | 'article'

// Tells the inline fallback script in app/layout.tsx that reveals are wired up.
if (typeof window !== 'undefined') (window as Window & { __piqReveal?: boolean }).__piqReveal = true

/**
 * Rise + fade once when scrolled into view (Motion `inView` + WAAPI animate).
 * Elements carry data-reveal so CSS can hide them before hydration; see
 * globals.css. Instant under reduced motion.
 */
export function Reveal({
  children,
  className,
  as = 'div',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  as?: Tag
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    return inView(el, () => revealElement(el, delay), { margin: VIEW_MARGIN })
  }, [delay])
  const Component = as as ElementType
  return (
    <Component ref={ref} className={className} data-reveal="">
      {children}
    </Component>
  )
}

/** A group whose RevealItem children rise in sequence, 60 ms apart. */
export function RevealGroup({
  children,
  className,
  as = 'div',
  stagger = 0.06,
}: {
  children: ReactNode
  className?: string
  as?: Tag
  stagger?: number
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    return inView(
      el,
      () => {
        el.querySelectorAll('[data-reveal-item]').forEach((item, i) =>
          revealElement(item, i * stagger),
        )
      },
      { margin: VIEW_MARGIN },
    )
  }, [stagger])
  const Component = as as ElementType
  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  )
}
