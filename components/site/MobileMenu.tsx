'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { buttonClasses } from '@/components/ui/Button'

type NavLink = { label: string; href: string }

/**
 * Full-width sheet below the header on small screens. Rendered into <body>
 * because the header's backdrop-filter would otherwise become the containing
 * block for the fixed-position sheet.
 */
export function MobileMenu({ links, cta }: { links: NavLink[]; cta: NavLink }) {
  const [open, setOpen] = useState(false)
  const [top, setTop] = useState(73)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) buttonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    const sheet = sheetRef.current
    sheet?.querySelector<HTMLElement>('a')?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key !== 'Tab' || !sheet) return
      // Keep focus inside the button + sheet while open
      const focusables = [
        buttonRef.current,
        ...sheet.querySelectorAll<HTMLElement>('a, button'),
      ].filter(Boolean) as HTMLElement[]
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }
    const onResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open, close])

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => {
          const bar = buttonRef.current?.closest('.header-bar')
          if (bar) setTop(Math.max(0, bar.getBoundingClientRect().bottom + 8))
          setOpen((v) => !v)
        }}
        className="flex size-11 items-center justify-center rounded-md border border-rule bg-paper-raised"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {open &&
        createPortal(
          <>
            <div
              aria-hidden="true"
              onClick={() => close()}
              className="fixed inset-0 z-30 bg-[rgba(17,17,16,0.18)]"
            />
            <div
              ref={sheetRef}
              id="mobile-menu"
              style={{ top }}
              className="fixed inset-x-3 z-40 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-2xl border border-rule bg-paper-raised shadow-[0_24px_60px_-24px_rgba(17,17,16,0.4)] sm:inset-x-5"
            >
              <nav aria-label="Mobile" className="flex flex-col px-5 py-3">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => close(false)}
                    className="flex min-h-14 items-center border-b border-rule-soft text-xl font-semibold tracking-[-0.02em] no-underline"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href={cta.href}
                  onClick={() => close(false)}
                  className={buttonClasses({ className: 'my-4 w-full' })}
                >
                  {cta.label} <span aria-hidden="true">→</span>
                </Link>
              </nav>
            </div>
          </>,
          document.body,
        )}
    </div>
  )
}
