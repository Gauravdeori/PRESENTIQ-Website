import 'server-only'
import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { demoSlotLabels, requestModes } from '@/content/pilot'
import { site, siteUrl } from '@/content/site'
import { confirmationEmailHtml, teamEmailHtml } from './email-templates'
import type { Lead } from './validation'

/**
 * Where form submissions go:
 *
 * 1. Saved to a file — every request is appended to `.data/leads.ndjson`
 *    (or LEADS_DIR). Read them with `npm run leads`. Hosts with a read-only
 *    disk (e.g. Vercel) skip this.
 * 2. Emailed to the team (support@presentiq.in) — through Resend when
 *    RESEND_API_KEY is set, otherwise through EmailJS when its keys are set
 *    (docs/EMAILJS.md). With LEADS_SEND_CONFIRMATION=true the visitor also
 *    gets a confirmation. Sent from the server, so keys never reach the browser
 *    and the spam checks in the action run first.
 *
 * A request succeeds if at least one channel delivered it. If none did, the
 * form shows an error instead of pretending, so no request is silently lost.
 */

const subjectLabel: Record<Lead['intent'], string> = {
  pilot: 'Pilot application',
  demo: 'Demo request',
  question: 'Question',
}

function formatDate(iso: string) {
  if (!iso) return ''
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`))
}

/** "Tue, 15 Dec 2026 · Morning, 10 am – 12 pm", or '' if nothing was chosen. */
export function demoPreference(lead: Lead) {
  if (lead.intent !== 'demo') return ''
  const parts = [
    formatDate(lead.preferredDate),
    lead.preferredTime && demoSlotLabels[lead.preferredTime],
  ]
  return parts.filter(Boolean).join(' · ')
}

function formatLead(lead: Lead) {
  const lines: [string, string][] = [
    ['Request', subjectLabel[lead.intent]],
    ...(lead.intent === 'demo'
      ? ([['Preferred time (IST)', demoPreference(lead) || 'No preference given']] as [
          string,
          string,
        ][])
      : []),
    ['Name', lead.name],
    ['Role', lead.role],
    ['Institution', lead.institution],
    ['City / state', lead.location],
    ['Approx. students', String(lead.students)],
    ['Email', lead.email],
    ['Phone', lead.phone || '—'],
    ['Message', lead.message || '—'],
  ]
  return lines.map(([k, v]) => `${k}: ${v}`).join('\n')
}

async function saveToFile(lead: Lead, receivedAt: string) {
  if (process.env.LEADS_STORE === 'off') return false
  const dir = path.resolve(/*turbopackIgnore: true*/ process.env.LEADS_DIR || '.data')
  try {
    await mkdir(dir, { recursive: true })
    await appendFile(
      path.join(dir, 'leads.ndjson'),
      JSON.stringify({ receivedAt, ...lead }) + '\n',
      'utf8',
    )
    return true
  } catch (err) {
    console.warn('[leads] could not save to file:', (err as Error).message)
    return false
  }
}

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'

function emailjsConfig() {
  const serviceId = process.env.EMAILJS_SERVICE_ID
  const templateId = process.env.EMAILJS_TEMPLATE_ID
  const publicKey = process.env.EMAILJS_PUBLIC_KEY
  const privateKey = process.env.EMAILJS_PRIVATE_KEY
  if (!serviceId || !templateId || !publicKey || !privateKey) return null
  return {
    serviceId,
    templateId,
    publicKey,
    privateKey,
    confirmTemplateId: process.env.EMAILJS_CONFIRM_TEMPLATE_ID || '',
  }
}

async function sendEmailJs(
  config: NonNullable<ReturnType<typeof emailjsConfig>>,
  templateId: string,
  params: Record<string, string>,
) {
  const res = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: config.serviceId,
      template_id: templateId,
      user_id: config.publicKey,
      accessToken: config.privateKey,
      template_params: params,
    }),
    signal: AbortSignal.timeout(10_000),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text()}`)
}

/** Variables available in the EmailJS templates — see docs/EMAILJS.md. */
/** Requests go here unless LEADS_TO_EMAIL says otherwise. */
export const leadsInbox = () => process.env.LEADS_TO_EMAIL || site.contactEmail || ''

/** Hosted logo for emails. Only on a real https domain: inboxes can't load localhost. */
const emailLogoUrl = () =>
  siteUrl.startsWith('https://') ? `${siteUrl}/brand/logo-email.png` : undefined

/** Variables available in the EmailJS templates — see docs/EMAILJS.md. */
export function templateParams(lead: Lead, receivedAt: string): Record<string, string> {
  const mode = requestModes[lead.intent]
  const preferredTime = demoPreference(lead) ? `${demoPreference(lead)} (IST)` : ''
  const firstName = lead.name.split(' ')[0] || lead.name
  const received =
    new Date(receivedAt).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    }) + ' IST'

  const html_body = teamEmailHtml({
    requestType: subjectLabel[lead.intent],
    institution: lead.institution,
    preferredTime: lead.intent === 'demo' ? preferredTime || 'No preference given' : undefined,
    rows: [
      { label: 'Name', value: lead.name },
      { label: 'Role', value: lead.role },
      { label: 'Institution', value: lead.institution },
      { label: 'City / state', value: lead.location },
      { label: 'Approx. students', value: lead.students.toLocaleString('en-IN') },
      { label: 'Email', value: lead.email, href: `mailto:${lead.email}` },
      ...(lead.phone
        ? [{ label: 'Phone', value: lead.phone, href: `tel:${lead.phone.replace(/[\s-]/g, '')}` }]
        : []),
    ],
    message: lead.message || undefined,
    replyTo: lead.email,
    replyName: firstName,
    receivedAt: received,
    logoUrl: emailLogoUrl(),
    siteName: site.name,
  })

  const confirm_html = confirmationEmailHtml({
    firstName,
    heading: mode.success.heading,
    body: mode.success.body,
    preferredTime: preferredTime || undefined,
    steps: mode.steps.slice(1),
    supportEmail: site.contactEmail || '',
    logoUrl: emailLogoUrl(),
    siteName: site.name,
  })

  return {
    to_email: leadsInbox(),
    subject: `${subjectLabel[lead.intent]}: ${lead.institution} (${lead.name})`,
    request_type: subjectLabel[lead.intent],
    preferred_time: preferredTime,
    from_name: lead.name,
    first_name: firstName,
    from_email: lead.email,
    reply_to: lead.email,
    role: lead.role,
    institution: lead.institution,
    location: lead.location,
    students: String(lead.students),
    phone: lead.phone || '—',
    message: lead.message || '—',
    summary: formatLead(lead),
    received_at: received,
    confirmation_heading: mode.success.heading,
    confirmation_body: mode.success.body,
    support_email: site.contactEmail || '',
    html_body,
    confirm_html,
  }
}

/** Resend's default test sender works without a verified domain. */
const RESEND_TEST_SENDER = 'Present IQ <onboarding@resend.dev>'

async function sendResend(apiKey: string, email: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(10_000),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
}

async function sendEmails(lead: Lead, receivedAt: string) {
  const params = templateParams(lead, receivedAt)
  const confirm = process.env.LEADS_SEND_CONFIRMATION === 'true'

  const resendKey = process.env.RESEND_API_KEY
  if (resendKey) {
    const from = process.env.LEADS_FROM_EMAIL || RESEND_TEST_SENDER
    await sendResend(resendKey, {
      from,
      to: leadsInbox()
        .split(',')
        .map((s) => s.trim()),
      reply_to: lead.email,
      subject: params.subject,
      html: params.html_body,
      text: params.summary,
    })
    if (confirm) {
      // The team already has the request; a failed confirmation isn't fatal.
      // Needs LEADS_FROM_EMAIL on a domain verified in Resend.
      await sendResend(resendKey, {
        from,
        to: [lead.email],
        reply_to: site.contactEmail ?? undefined,
        subject: params.confirmation_heading,
        html: params.confirm_html,
      }).catch((err) => console.warn('[leads] confirmation email failed:', (err as Error).message))
    }
    return true
  }

  const config = emailjsConfig()
  if (!config) return false
  await sendEmailJs(config, config.templateId, params)
  if (config.confirmTemplateId) {
    await sendEmailJs(config, config.confirmTemplateId, params).catch((err) =>
      console.warn('[leads] confirmation email failed:', (err as Error).message),
    )
  }
  return true
}

export async function deliverLead(lead: Lead) {
  const receivedAt = new Date().toISOString()
  const [file, email] = await Promise.allSettled([
    saveToFile(lead, receivedAt),
    sendEmails(lead, receivedAt),
  ])
  const saved = file.status === 'fulfilled' && file.value
  const emailed = email.status === 'fulfilled' && email.value
  if (email.status === 'rejected') console.error('[leads] email failed:', email.reason)

  console.info(
    `[leads] ${subjectLabel[lead.intent]} from ${lead.institution} — saved: ${saved}, emailed to ${leadsInbox()}: ${emailed}`,
  )
  if (!saved && !emailed) {
    throw new Error(
      'No delivery channel worked. Set RESEND_API_KEY (or the EMAILJS_* keys), or allow writing to LEADS_DIR.',
    )
  }
}
