import { Reveal, RevealGroup } from '@/components/ui/Reveal'
import { RevealItem } from '@/components/ui/RevealItem'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { nextSteps } from '@/content/site'
import { cn } from '@/lib/cn'

/** Chapter 08 — the planned pilot and the longer roadmap (dossier §16). */
export function WhatsNext() {
  const { pilot, roadmap } = nextSteps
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
                    <dd className="m-0 font-mono text-[34px] leading-none tracking-[-0.04em]">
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

        {/* Roadmap */}
        <div className="flex flex-col gap-6">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em]">{roadmap.title}</h3>
            <p className="m-0 font-mono text-xs text-muted">{roadmap.note}</p>
          </Reveal>
          <RevealGroup
            as="ol"
            className="relative m-0 grid list-none gap-0 p-0 md:grid-cols-5 md:gap-5"
          >
            {roadmap.phases.map((phase, i) => {
              const current = i === 0
              return (
                <RevealItem
                  as="li"
                  key={phase.phase}
                  className="relative flex gap-5 pb-8 md:flex-col md:gap-4 md:pb-0"
                >
                  {/* Node, plus a track to the next phase: vertical on mobile, horizontal on desktop */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative z-10 mt-1 block size-3.5 shrink-0 rounded-full border-2 border-ink md:mt-0',
                      current ? 'bg-ink' : 'bg-paper',
                    )}
                  />
                  {i < roadmap.phases.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[22px] bottom-0 left-[6.5px] w-px bg-rule md:top-[6.5px] md:right-[-20px] md:bottom-auto md:left-3.5 md:h-px md:w-auto"
                    />
                  )}
                  <div className="flex flex-col gap-1.5">
                    <span
                      className={cn(
                        'font-mono text-xs tracking-[0.08em] uppercase',
                        current ? 'text-ink' : 'text-muted',
                      )}
                    >
                      {phase.phase}
                    </span>
                    <span className="text-[17px] leading-tight font-semibold tracking-[-0.015em]">
                      {phase.title}
                    </span>
                    <span className="text-sm text-ink-soft">{phase.body}</span>
                  </div>
                </RevealItem>
              )
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
