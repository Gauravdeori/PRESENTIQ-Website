import { ReadMore } from '@/components/ui/ReadMore'
import { Reveal, RevealGroup } from '@/components/ui/Reveal'
import { RevealItem } from '@/components/ui/RevealItem'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faq, type FaqItem } from '@/content/faq'
import { faqSection, site } from '@/content/site'

function FaqCard({ item }: { item: FaqItem }) {
  return (
    <details className="group faq-item rounded-xl border border-rule bg-paper-raised px-[22px] transition-colors open:border-ink/40">
      <summary className="flex min-h-[80px] items-center justify-between gap-6 py-5 text-[17px] font-medium">
        {item.question}
        <span
          aria-hidden="true"
          className="faq-plus flex size-[30px] shrink-0 items-center justify-center rounded-full border border-rule font-mono text-base"
        >
          +
        </span>
      </summary>
      <p className="m-0 mb-5 max-w-[560px] text-ink-soft">{item.answer}</p>
    </details>
  )
}

const PRIMARY_FAQ_COUNT = 4

export function Faq() {
  const primary = faq.slice(0, PRIMARY_FAQ_COUNT)
  const more = faq.slice(PRIMARY_FAQ_COUNT)

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-rule section-y">
      <div className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-14">
        <Reveal className="md:sticky md:top-28">
          <SectionHeading id="faq-title" eyebrow={faqSection.eyebrow} heading={faqSection.heading}>
            <p className="m-0 text-ink-soft">
              {faqSection.contactLead}{' '}
              <a href={`mailto:${site.contactEmail}`} className="underline-offset-4">
                {site.contactEmail}
              </a>
              .
            </p>
          </SectionHeading>
        </Reveal>

        <div className="flex flex-col gap-4">
          <RevealGroup className="flex flex-col gap-2.5">
            {primary.map((item) => (
              <RevealItem key={item.question}>
                <FaqCard item={item} />
              </RevealItem>
            ))}
          </RevealGroup>

          {more.length > 0 && (
            <ReadMore
              label={`Show ${more.length} more questions`}
              openLabel="Show fewer questions"
              panelClassName="pt-3"
            >
              <div className="flex flex-col gap-2.5">
                {more.map((item) => (
                  <FaqCard key={item.question} item={item} />
                ))}
              </div>
            </ReadMore>
          )}
        </div>
      </div>
    </section>
  )
}
