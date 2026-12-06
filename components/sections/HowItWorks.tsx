import type { ReactNode } from 'react'
import { PhoneTile, PinTile, RegisterTile } from '@/components/art/StepTiles'
import { RevealGroup } from '@/components/ui/Reveal'
import { RevealItem } from '@/components/ui/RevealItem'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { hero, howItWorks } from '@/content/site'

const tiles: ReactNode[] = [
  <PinTile key="pin" pin={hero.art.session.pin} time="4:12" />,
  <PhoneTile
    key="phone"
    course="Operating Systems"
    pin={hero.art.session.pin}
    location="Inside Room 204"
    action="Check in"
  />,
  <RegisterTile key="register" />,
]

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="border-t border-rule section-y">
      <div className="container-site flex flex-col gap-14">
        <RevealGroup className="flex max-w-[760px] flex-col gap-5">
          <RevealItem>
            <SectionHeading
              id="how-title"
              eyebrow={howItWorks.eyebrow}
              heading={howItWorks.heading}
            />
          </RevealItem>
          <RevealItem>
            <Tag>{howItWorks.status}</Tag>
          </RevealItem>
        </RevealGroup>

        <RevealGroup
          as="ol"
          className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5 p-0"
        >
          {howItWorks.steps.map((step, i) => (
            <RevealItem
              as="li"
              key={step.number}
              className="flex card-hover flex-col rounded-2xl border border-rule bg-paper-raised p-2.5"
            >
              {tiles[i]}
              <div className="flex flex-col gap-2.5 px-[18px] pt-[22px] pb-[18px]">
                <p className="m-0 font-mono text-[13px] text-muted" aria-hidden="true">
                  {step.number}
                </p>
                <h3 className="m-0 text-[22px] leading-tight font-semibold tracking-[-0.02em]">
                  <span className="sr-only">Step {Number(step.number)}: </span>
                  {step.title}
                </h3>
                <p className="m-0 text-[15px] text-ink-soft">{step.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
