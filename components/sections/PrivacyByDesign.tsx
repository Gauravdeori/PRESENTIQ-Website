import Link from 'next/link'
import { Check } from '@/components/ui/Check'
import { ReadMore } from '@/components/ui/ReadMore'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { privacySection as p } from '@/content/site'

/** Chapter 06 — compact privacy ledger, with role/audit details behind Read more. */
export function PrivacyByDesign() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-title"
      className="border-t border-rule section-y"
    >
      <div className="container-site flex flex-col gap-12">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal className="flex flex-col gap-6">
            <SectionHeading id="privacy-title" eyebrow={p.eyebrow} heading={p.heading} />
            <p className="m-0 max-w-[460px] text-[17px] text-ink-soft">{p.body}</p>
            <Link
              href={p.link.href}
              className="group inline-flex min-h-11 items-center gap-2 self-start font-medium underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              {p.link.label}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </Reveal>

          {/* Ledger: uses vs never needs */}
          <Reveal
            delay={0.08}
            className="grid overflow-hidden rounded-2xl border border-rule bg-paper-raised sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          >
            <div className="flex flex-col gap-5 p-7 sm:p-8">
              <h3 className="m-0 text-eyebrow font-normal text-muted">{p.uses.title}</h3>
              <ul className="m-0 flex list-none flex-col gap-4 p-0 text-[15px]">
                {p.uses.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="on-dark flex flex-col gap-5 bg-ink p-7 text-paper sm:p-8">
              <h3 className="m-0 text-eyebrow font-normal text-on-dark-muted">{p.never.title}</h3>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {p.never.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-3 border-b border-rule-dark pb-3 text-lg font-medium tracking-[-0.01em] last:border-b-0"
                  >
                    <span className="text-on-dark-soft line-through decoration-on-dark-muted decoration-1">
                      {item}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.08em] text-on-dark-muted">
                      NONE
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <ReadMore label="Read access & security rules" openLabel="Hide access rules">
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 p-0">
            {p.principles.map((item, i) => (
              <li
                key={item.title}
                className="flex card-hover flex-col gap-3 rounded-2xl border border-rule bg-paper-raised p-7"
              >
                <span aria-hidden="true" className="font-mono text-[13px] text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="m-0 text-xl leading-tight font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="m-0 text-[15px] text-ink-soft">{item.body}</p>
              </li>
            ))}
          </ul>
        </ReadMore>
      </div>
    </section>
  )
}
