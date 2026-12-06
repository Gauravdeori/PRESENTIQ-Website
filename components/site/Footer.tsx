import Link from 'next/link'
import { footer, site } from '@/content/site'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Wordmark } from './Logo'

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-rule">
      <div className="container-site flex flex-col gap-12 pt-14 pb-10">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[320px] flex-col gap-2.5">
            <Wordmark height={40} className="mb-1 self-start" />
            <p className="m-0 text-sm text-muted">{site.tagline}</p>
            {site.contactEmail && (
              <a
                href={`mailto:${site.contactEmail}`}
                className="flex min-h-11 items-center self-start text-sm font-medium underline-offset-4"
              >
                {site.contactEmail}
              </a>
            )}
            <p className="m-0 flex items-center gap-2.5 self-start rounded-md border border-rule px-3 py-2 text-[13px] text-ink-soft">
              <span className="font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
                Incubated at
              </span>
              <span>
                <abbr title={site.incubation.centreFull} className="no-underline">
                  {site.incubation.centre}
                </abbr>
                , {site.incubation.university}
              </span>
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-16 gap-y-8 text-sm">
            {footer.columns.map((col) => (
              <div key={col.title} className="flex flex-col">
                <Eyebrow as="span" className="mb-1 text-[11px]">
                  {col.title}
                </Eyebrow>
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex min-h-11 items-center no-underline hover:text-muted"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-rule pt-5 font-mono text-xs text-muted">
          <span>
            {footer.copyright} · {footer.madeIn}
          </span>
          {site.social.length > 0 && (
            <span className="flex gap-4">
              {site.social.map((s) => (
                <a key={s.href} href={s.href} className="no-underline hover:text-ink">
                  {s.label}
                </a>
              ))}
            </span>
          )}
        </div>
      </div>
    </footer>
  )
}
