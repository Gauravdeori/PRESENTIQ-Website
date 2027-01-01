'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import campusBg from '@/assets/hero/campus-pixel-bg.jpg'

/**
 * Floating pixel sprites echoing the generated campus illustration and
 * Present IQ's pixel-art logo. Stepped GPU-only motion (transform + opacity).
 */
const PIXEL_TILES: {
  x: string
  y: string
  size: number
  color: string
  opacity: number
  duration: string
  delay: string
}[] = [
  { x: '6%', y: '20%', size: 8, color: 'bg-ink', opacity: 0.14, duration: '6.5s', delay: '0s' },
  { x: '13%', y: '72%', size: 10, color: 'bg-mid', opacity: 0.35, duration: '7.8s', delay: '1.2s' },
  { x: '24%', y: '14%', size: 6, color: 'bg-success', opacity: 0.22, duration: '5.8s', delay: '2.1s' },
  { x: '34%', y: '84%', size: 8, color: 'bg-ink', opacity: 0.12, duration: '7.2s', delay: '0.7s' },
  { x: '44%', y: '26%', size: 10, color: 'bg-mid', opacity: 0.3, duration: '8.4s', delay: '1.8s' },
  { x: '48%', y: '66%', size: 6, color: 'bg-ink', opacity: 0.14, duration: '6.2s', delay: '3.1s' },
  { x: '54%', y: '16%', size: 8, color: 'bg-success', opacity: 0.2, duration: '7.6s', delay: '0.4s' },
  { x: '63%', y: '88%', size: 10, color: 'bg-mid', opacity: 0.28, duration: '6.9s', delay: '2.6s' },
  { x: '78%', y: '12%', size: 8, color: 'bg-ink', opacity: 0.12, duration: '7.4s', delay: '1.5s' },
  { x: '91%', y: '24%', size: 10, color: 'bg-success', opacity: 0.18, duration: '8.1s', delay: '0.9s' },
  { x: '94%', y: '74%', size: 8, color: 'bg-mid', opacity: 0.3, duration: '6.6s', delay: '2.9s' },
  { x: '87%', y: '86%', size: 6, color: 'bg-ink', opacity: 0.15, duration: '5.9s', delay: '1.1s' },
]

/**
 * Generated isometric pixel-art campus hero background.
 * Uses mix-blend-multiply so its warm paper tone melts seamlessly into
 * the hero background and dot grid. Pauses off-screen or in hidden tabs.
 */
export function HeroPixelBg() {
  const ref = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let inView = true
    const update = () => setPaused(!inView || document.hidden)

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting)
        update()
      },
      { threshold: 0.01 },
    )
    observer.observe(el)
    document.addEventListener('visibilitychange', update)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-paused={paused ? 'true' : 'false'}
      className="hero-bg pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Generated pixel-art campus blended seamlessly onto paper */}
      <div className="hero-bg-mask absolute inset-0">
        <div className="absolute inset-0 campus-drift">
          <Image
            src={campusBg}
            alt=""
            fill
            priority
            quality={72}
            sizes="100vw"
            className="object-cover object-[72%_bottom] opacity-60 mix-blend-multiply md:object-[62%_center] md:opacity-75"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
      </div>

      {/* Soft top/bottom fade into adjacent sections */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-paper to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />

      {/* Subtle stepped floating pixel particles */}
      {PIXEL_TILES.map((tile, i) => (
        <span
          key={i}
          className={`absolute block pixel-tile ${tile.color}`}
          style={
            {
              left: tile.x,
              top: tile.y,
              width: tile.size,
              height: tile.size,
              '--px-o': tile.opacity,
              '--px-t': tile.duration,
              '--px-d': tile.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

