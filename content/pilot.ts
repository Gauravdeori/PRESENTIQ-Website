/**
 * The /pilot page has three modes, picked by `?intent=`. Each mode has its
 * own heading, steps and confirmation. Nothing here promises a duration,
 * a format or a response time: those are business decisions not in the dossier.
 */
import type { DemoSlot, Intent } from '@/lib/validation'

type RequestMode = {
  /** Label on the mode switch and the submit button */
  label: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  heading: string
  body: string
  steps: string[]
  messagePlaceholder: string
  success: { heading: string; body: string }
}

export const requestModes: Record<Intent, RequestMode> = {
  demo: {
    label: 'Book a demo',
    metaTitle: 'Book a demo',
    metaDescription:
      'See Present IQ’s Geo-PIN check-in and live eligibility tracking in a walkthrough for your college.',
    eyebrow: 'Book a demo',
    heading: 'See a whole lecture’s attendance done in one walkthrough.',
    body: 'We’ll show you the teacher opening a session, students checking in with Geo-PIN, and the register and 75% status updating straight away. Pick a time that suits you and we’ll confirm by email.',
    steps: [
      'Tell us about your college and when suits you.',
      'We email you to confirm the time.',
      'We walk you through Geo-PIN, the Eligibility Tracker and reports, with sample data.',
    ],
    messagePlaceholder:
      'Anything you’d like us to cover, such as offline classrooms or NAAC reports.',
    success: {
      heading: 'Demo request received.',
      body: 'We’ll email you to confirm a time for the walkthrough.',
    },
  },
  pilot: {
    label: 'Apply for the pilot',
    metaTitle: 'Apply for the pilot',
    metaDescription:
      'Present IQ is bringing on a small group of colleges for its first pilot. Tell us about your campus and we’ll set up a walkthrough.',
    eyebrow: 'Pilot programme',
    heading: 'Run Present IQ in your department next semester.',
    body: 'We’re bringing on a small group of colleges for our first pilot. Tell us about your campus and we’ll set up a walkthrough.',
    steps: [
      'Tell us about your campus using this form.',
      'We reply by email to set up a walkthrough.',
      'Start with one department, then expand campus-wide.',
    ],
    messagePlaceholder: 'Departments, timelines, anything we should know.',
    success: {
      heading: 'Thanks — we’ve got your application.',
      body: 'We’ll reply by email to set up a walkthrough for your campus.',
    },
  },
  question: {
    label: 'Ask a question',
    metaTitle: 'Contact us',
    metaDescription: 'Ask the Present IQ team a question about attendance, the pilot or privacy.',
    eyebrow: 'Contact',
    heading: 'Ask us anything about Present IQ.',
    body: 'Questions about how Geo-PIN works, the pilot, or how student data is handled.',
    steps: ['Tell us who you are and what you’d like to know.', 'We reply by email.'],
    messagePlaceholder: 'Your question',
    success: {
      heading: 'Thanks — we’ve got your question.',
      body: 'We’ll reply by email.',
    },
  },
}

/** Time slots offered for a demo. These are preferences, not bookings. */
export const demoSlotLabels: Record<DemoSlot, string> = {
  morning: 'Morning, 10 am – 12 pm',
  afternoon: 'Afternoon, 12 – 3 pm',
  late: 'Late afternoon, 3 – 5 pm',
  any: 'Any time',
}
