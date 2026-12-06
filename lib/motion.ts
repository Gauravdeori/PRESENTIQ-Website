'use client'

/**
 * Motion, kept small: `inView` (IntersectionObserver helper) and the
 * WAAPI-based `animate` from motion/mini. Together they are a few kB,
 * against ~55 kB for the full motion/react component layer.
 */
import { inView } from 'motion'
import { animate } from 'motion/mini'

const EASE = [0.2, 0.7, 0.2, 1] as const
export const VIEW_MARGIN = '0px 0px -10% 0px'

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Rise 16px + fade, once. Marks the element revealed so the CSS hide rule stops applying. */
export function revealElement(el: Element, delay = 0) {
  el.setAttribute('data-revealed', '')
  if (prefersReducedMotion()) return
  const controls = animate(
    el,
    { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0)'] },
    { duration: 0.6, ease: EASE, delay },
  )
  // Hand control back to CSS afterwards so hover transforms keep working.
  controls.then(() => {
    const node = el as HTMLElement
    node.getAnimations().forEach((a) => a.cancel())
    node.style.removeProperty('transform')
    node.style.removeProperty('opacity')
  })
}

export { inView }
