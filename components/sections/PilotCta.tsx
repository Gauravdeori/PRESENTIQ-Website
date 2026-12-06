import { RegisterGrid } from '@/components/art/RegisterGrid'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { pilotCta } from '@/content/site'

export function PilotCta() {
  return (
    <section id="pilot" aria-labelledby="pilot-title" className="pb-[72px] md:pb-[120px]">
      <div className="container-site">
        <Reveal>
          <div className="on-dark relative overflow-hidden rounded-3xl bg-ink p-[clamp(32px,6vw,88px)] text-paper">
            <RegisterGrid className="pointer-events-none absolute top-1/2 -right-5 -translate-y-1/2 -rotate-6 opacity-55" />
            <div className="relative flex max-w-[600px] flex-col gap-[22px]">
              <h2
                id="pilot-title"
                className="m-0 text-[clamp(38px,4.8vw,66px)] leading-none font-semibold tracking-[-0.045em]"
              >
                {pilotCta.heading}
              </h2>
              <p className="m-0 max-w-[480px] text-[17px] text-on-dark-soft">{pilotCta.body}</p>
              <div className="mt-1.5 flex flex-wrap gap-3.5">
                <ButtonLink href={pilotCta.primary.href} variant="inverse" arrow>
                  {pilotCta.primary.label}
                </ButtonLink>
                <ButtonLink href={pilotCta.secondary.href} variant="outline-dark">
                  {pilotCta.secondary.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
