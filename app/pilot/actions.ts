'use server'

import { headers } from 'next/headers'
import { deliverLead, demoPreference } from '@/lib/leads'
import type { LeadFormState } from '@/lib/lead-state'
import { rateLimit } from '@/lib/rate-limit'
import { HONEYPOT, fieldErrors, leadSchema, normaliseLead } from '@/lib/validation'

const FIELDS = [
  'name',
  'role',
  'institution',
  'location',
  'students',
  'email',
  'phone',
  'message',
  'intent',
  'preferredDate',
  'preferredTime',
] as const

export async function submitLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const values: Record<string, string> = {}
  for (const key of FIELDS) {
    const v = formData.get(key)
    if (typeof v === 'string') values[key] = v
  }

  // Honeypot: bots fill every field. Pretend it worked and drop it.
  const trap = formData.get(HONEYPOT)
  if (typeof trap === 'string' && trap.trim() !== '') {
    return { status: 'success', errors: {}, values: {} }
  }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  const limit = rateLimit(`lead:${ip}`)
  if (!limit.ok) {
    return {
      status: 'limited',
      errors: {},
      values,
      message: 'Too many submissions from this connection. Please try again in a few minutes.',
    }
  }

  const parsed = leadSchema.safeParse(values)
  if (!parsed.success) {
    return {
      status: 'invalid',
      errors: fieldErrors(parsed.error),
      values,
      message: 'Some details need fixing. Check the highlighted fields.',
    }
  }

  const lead = normaliseLead(parsed.data)
  try {
    await deliverLead(lead)
  } catch (err) {
    console.error('[leads] delivery failed', err)
    return {
      status: 'error',
      errors: {},
      values,
      message: 'We couldn’t send your request just now. Please try again in a moment.',
    }
  }

  return {
    status: 'success',
    errors: {},
    values: {},
    sent: { intent: lead.intent, preference: demoPreference(lead) },
  }
}
