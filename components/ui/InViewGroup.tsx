'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { inView } from '@/lib/motion'

/**
 * Sets data-shown="true" once the element is in view. Children animate with
 * CSS (.grow-y, .grow-x, .fade-cell in globals.css), which is cheaper than a
 * JS animation per bar or heatmap cell. Reduced motion is handled in CSS.
 */
export function InViewGroup({
  children,
  className,
  as: Tag = 'div',
  ...rest
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'figure'
} & Partial<Record<`aria-${string}` | 'role', string>>) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    return inView(el, () => el.setAttribute('data-shown', 'true'), { margin: '0px 0px -15% 0px' })
  }, [])
  return (
    <Tag ref={ref} className={className} data-shown="false" {...rest}>
      {children}
    </Tag>
  )
}
