'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'

type NavLink = { label: string; href: string; id: string }

/** Desktop nav pill. Highlights the chapter in view (home page only). */
export function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname()
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (pathname !== '/') return
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)
    const visible = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top)
          else visible.delete(e.target.id)
        }
        // The topmost section crossing the reading line wins
        const next = [...visible.entries()].sort((a, b) => a[1] - b[1])[0]?.[0] ?? null
        setActive(next)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [links, pathname])

  const current = pathname === '/' ? active : null

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="m-0 flex list-none gap-0.5 rounded-full border border-rule bg-paper-sunk p-1 text-sm">
        {links.map((link) => {
          const on = current === link.id
          return (
            <li key={link.id}>
              <Link
                href={link.href}
                aria-current={on ? 'location' : undefined}
                className={cn(
                  'block rounded-full px-3.5 py-[7px] no-underline transition-[background-color,color,box-shadow] duration-200',
                  on
                    ? 'bg-paper-raised text-ink shadow-[0_1px_2px_rgba(17,17,16,0.08),0_0_0_1px_var(--color-rule)]'
                    : 'text-ink-soft hover:bg-paper-raised/70 hover:text-ink',
                )}
              >
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
