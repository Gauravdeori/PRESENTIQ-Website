'use client'

import { useEffect, useState } from 'react'
import { LogoMark, Wordmark } from './Logo'

const STORAGE_KEY = 'piq_intro_seen'

/**
 * First-visit branded entrance overlay (~1.25s total).
 * Plays once per browser session, skippable on click or Escape,
 * and completely skipped under prefers-reduced-motion or repeat visits
 * via the inline <head> guard setting [data-intro-skip="true"].
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<'idle' | 'exit' | 'done'>('idle')

  useEffect(() => {
    const html = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let alreadySeen = html.getAttribute('data-intro-skip') === 'true'

    if (!alreadySeen && !reduced) {
      try {
        alreadySeen = Boolean(window.sessionStorage.getItem(STORAGE_KEY))
        if (!alreadySeen) window.sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // sessionStorage may be blocked in strict privacy modes; still play once.
      }
    }

    if (alreadySeen || reduced) {
      const skipTimer = window.setTimeout(() => setPhase('done'), 0)
      return () => window.clearTimeout(skipTimer)
    }

    const exitTimer = window.setTimeout(() => setPhase('exit'), 880)
    const doneTimer = window.setTimeout(() => setPhase('done'), 1420)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhase('exit')
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      role="presentation"
      onClick={() => setPhase('exit')}
      data-exit={phase === 'exit' ? 'true' : 'false'}
      className="intro-splash fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-6 bg-paper bg-dots"
    >
      <div className="intro-brand flex flex-col items-center gap-4">
        <div className="flex items-center justify-center rounded-2xl border border-rule bg-paper-raised p-4 shadow-float">
          <LogoMark size={64} />
        </div>
        <Wordmark height={32} />
      </div>

      <div className="flex w-[180px] flex-col items-center gap-2">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-rule">
          <div className="intro-bar h-full w-full origin-left bg-ink" />
        </div>
        <p className="m-0 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
          Zero-hardware attendance
        </p>
      </div>
    </div>
  )
}
