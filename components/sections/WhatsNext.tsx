import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { nextSteps } from '@/content/site'
import { cn } from '@/lib/cn'

/** Chapter 08 — the upcoming pilot programme. */
export function WhatsNext() {
  const { pilot } = nextSteps
  return (
    <section id="next" aria-labelledby="next-title" className="border-t border-rule section-y">
      <div className="container-site flex flex-col gap-14">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal className="flex flex-col gap-6">
            <SectionHeading
              id="next-title"
              eyebrow={nextSteps.eyebrow}
              heading={nextSteps.heading}
            />
            <p className="m-0 max-w-[480px] text-[17px] text-ink-soft">{nextSteps.body}</p>
          </Reveal>

          {/* Pilot card */}
          <Reveal
            delay={0.08}
            className="flex flex-col gap-6 rounded-2xl border border-rule bg-paper-sunk bg-dots p-2.5"
          >
            <div className="flex flex-col gap-6 rounded-xl border border-rule bg-paper-raised p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em]">{pilot.title}</h3>
                <Tag>{pilot.tag}</Tag>
              </div>
              <dl className="m-0 grid grid-cols-2 border-y border-rule-soft">
                {pilot.scale.map((s, i) => (
                  <div
                    key={s.label}
                    className={cn(
                      'flex flex-col-reverse py-4',
                      i > 0 && 'border-l border-rule-soft pl-5',
                    )}
                  >
                    <dt className="text-[13px] text-muted">{s.label}</dt>
                    <dd className="m-0 font-mono text-[26px] leading-none tracking-[-0.03em] sm:text-[30px]">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-3">
                <h4 className="m-0 text-eyebrow font-normal text-muted">{pilot.testsTitle}</h4>
                <ol className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">
                  {pilot.tests.map((t, i) => (
                    <li key={t} className="flex gap-3">
                      <span aria-hidden="true" className="font-mono text-[13px] text-muted">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
