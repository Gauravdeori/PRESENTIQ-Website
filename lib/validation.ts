import { z } from 'zod'

export const roles = ['Principal', 'HoD', 'Teacher', 'Other'] as const
export const intents = ['pilot', 'demo', 'question'] as const
export type Intent = (typeof intents)[number]
export const demoSlots = ['morning', 'afternoon', 'late', 'any'] as const
export type DemoSlot = (typeof demoSlots)[number]

/** Today's date in India as YYYY-MM-DD, so date checks match what the visitor sees. */
export function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now)
}

function addDays(isoDate: string, days: number) {
  const d = new Date(`${isoDate}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** How far ahead a demo date can be requested. */
export const DEMO_MAX_DAYS_AHEAD = 90

const isoDate = /^\d{4}-\d{2}-\d{2}$/

const trimmed = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`)

export const leadSchema = z.object({
  name: trimmed(120).min(2, 'Enter your full name.'),
  role: z.enum(roles, { error: 'Choose your role.' }),
  institution: trimmed(200).min(2, 'Enter your institution’s name.'),
  location: trimmed(120).min(2, 'Enter your city and state.'),
  students: z.preprocess(
    (v) => (typeof v === 'string' && v.trim() === '' ? undefined : v),
    z.coerce
      .number({ error: 'Enter an approximate number of students, for example 800.' })
      .int('Enter a whole number.')
      .min(1, 'Enter a number above zero.')
      .max(500000, 'That looks too large — check the number.'),
  ),
  email: z.email({ error: 'Enter a valid email address.' }).trim().max(254),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((v) => v === '' || /^[+\d][\d\s-]{6,18}$/.test(v), {
      message: 'Enter a valid phone number, or leave it blank.',
    })
    .optional()
    .default(''),
  message: trimmed(2000).optional().default(''),
  intent: z.enum(intents).catch('pilot'),
  /** Demo only: the day and time of day the visitor would prefer. */
  preferredDate: z
    .string()
    .trim()
    .optional()
    .default('')
    .refine((v) => v === '' || isoDate.test(v), { message: 'Choose a date from the calendar.' })
    .refine((v) => v === '' || v >= todayInIndia(), { message: 'Choose today or a later date.' })
    .refine((v) => v === '' || v <= addDays(todayInIndia(), DEMO_MAX_DAYS_AHEAD), {
      message: `Choose a date within the next ${DEMO_MAX_DAYS_AHEAD} days.`,
    }),
  preferredTime: z.enum(demoSlots).optional().catch(undefined),
})

export type Lead = z.infer<typeof leadSchema>

/** Demo preferences only mean something on a demo request. */
export function normaliseLead(lead: Lead): Lead {
  if (lead.intent === 'demo') return lead
  return { ...lead, preferredDate: '', preferredTime: undefined }
}
export type LeadField = keyof Lead
export type FieldErrors = Partial<Record<LeadField, string>>

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {}
  for (const issue of error.issues) {
    const key = issue.path[0] as LeadField | undefined
    if (key && !out[key]) out[key] = issue.message
  }
  return out
}

/** Honeypot field name — real users never see or fill it. */
export const HONEYPOT = 'company_website'
