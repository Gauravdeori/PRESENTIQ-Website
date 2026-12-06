import { Audience } from '@/components/sections/Audience'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Impact } from '@/components/sections/Impact'
import { PilotCta } from '@/components/sections/PilotCta'
import { PrivacyByDesign } from '@/components/sections/PrivacyByDesign'
import { Product } from '@/components/sections/Product'
import { RuleBand } from '@/components/sections/RuleBand'
import { Story } from '@/components/sections/Story'
import { WhatsNext } from '@/components/sections/WhatsNext'
import { jsonLd } from '@/lib/json-ld'

/** The home page reads as a story: why → how → what → impact → trust → who → next. */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\u003c') }}
      />
      <Hero />
      <Story />
      <HowItWorks />
      <Product />
      <RuleBand />
      <Impact />
      <PrivacyByDesign />
      <Audience />
      <WhatsNext />
      <Faq />
      <PilotCta />
    </>
  )
}
