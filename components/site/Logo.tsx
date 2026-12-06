import type React from 'react'
import Image from 'next/image'
import mark from '@/assets/brand/mark-256.png'
import wordmark from '@/assets/brand/wordmark-96.png'
import { cn } from '@/lib/cn'

/**
 * The Present IQ logo (assets/brand, cut from present-iq-logo-source.jpg):
 * the calendar-and-cap mark, and the "PresentIQ" pixel wordmark.
 */

const widthFor = (img: { width: number; height: number }, height: number) =>
  Math.round((img.width / img.height) * height)

/** The calendar-and-cap mark on its own. Decorative: pair it with text. */
export function LogoMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <Image
      src={mark}
      alt=""
      height={size}
      width={widthFor(mark, size)}
      className={cn('shrink-0', className)}
    />
  )
}

/** Mark + wordmark, as used in the header and footer. */
export function Wordmark({
  className,
  height = 34,
  priority = false,
}: {
  className?: string
  /** Height of the mark in px; the wordmark scales with it */
  height?: number
  priority?: boolean
}) {
  const textHeight = Math.round(height * 0.56)
  return (
    <span
      className={cn('inline-flex items-center gap-2', className)}
      style={{ '--mark-h': `${height}px` } as React.CSSProperties}
    >
      <Image
        src={mark}
        alt=""
        height={height}
        width={widthFor(mark, height)}
        priority={priority}
        className="h-(--mark-h) w-auto shrink-0"
      />
      <Image
        src={wordmark}
        alt="Present IQ"
        height={textHeight}
        width={widthFor(wordmark, textHeight)}
        priority={priority}
        className="h-[calc(var(--mark-h)*0.56)] w-auto shrink-0"
      />
    </span>
  )
}
