import { WeeklyBars } from '@/components/art/WeeklyBars'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ruleBand } from '@/content/site'

export function RuleBand() {
  return (
    <section aria-labelledby="rule-title" className="on-dark bg-ink section-y text-paper">
      <div className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-center gap-16">
        <Reveal>
          <SectionHeading
            id="rule-title"
            eyebrow={ruleBand.eyebrow}
            heading={ruleBand.heading}
            className="gap-6"
            eyebrowClassName="text-on-dark-muted"
            headingClassName="text-[clamp(38px,4.6vw,62px)] leading-none tracking-[-0.045em]"
          >
            <p className="m-0 max-w-[480px] text-[17px] text-on-dark-soft">{ruleBand.body}</p>
          </SectionHeading>
        </Reveal>
        <Reveal delay={0.1}>
          <WeeklyBars />
        </Reveal>
      </div>
    </section>
  )
}
