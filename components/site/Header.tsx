import Link from 'next/link'
import { nav } from '@/content/site'
import { buttonClasses } from '@/components/ui/Button'
import { Wordmark } from './Logo'
import { MobileMenu } from './MobileMenu'
import { NavLinks } from './NavLinks'
import { ScrollFlag } from './ScrollFlag'

/**
 * Floating top bar. It overlaps the top of each page (pages start with
 * `pt-header`), gains a blur and a soft shadow once the page scrolls, and
 * shows reading progress along its bottom edge.
 */
export function Header() {
  return (
    <header className="site-header pointer-events-none sticky top-0 z-30 -mb-[var(--header-h)] h-[var(--header-h)] pt-3">
      <ScrollFlag />
      <div className="container-site">
        <div className="header-bar pointer-events-auto relative flex h-[60px] items-center justify-between gap-4 rounded-2xl border border-rule bg-[rgba(251,250,247,0.88)] pr-2 pl-4">
          <Link href="/" className="flex min-h-11 items-center no-underline">
            <Wordmark priority className="max-[399px]:[--mark-h:26px]!" />
          </Link>

          <NavLinks links={nav.links} />

          <div className="flex items-center gap-2">
            <Link
              href={nav.cta.href}
              className={buttonClasses({
                size: 'md',
                className: 'hidden whitespace-nowrap min-[340px]:inline-flex',
              })}
            >
              {nav.cta.label}
            </Link>
            <MobileMenu links={nav.links} cta={nav.cta} />
          </div>

          <span aria-hidden="true" className="scroll-progress" />
        </div>
      </div>
    </header>
  )
}
