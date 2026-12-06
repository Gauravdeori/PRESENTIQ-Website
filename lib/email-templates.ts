/**
 * HTML emails for form requests. Table layout and inline styles, because
 * that's what email clients (Gmail, Outlook) reliably render.
 *
 * Kept free of app imports so it can be rendered on its own for previews:
 * everything it needs is passed in.
 */

export type EmailRow = { label: string; value: string; href?: string }

export type TeamEmail = {
  /** e.g. "Demo request" */
  requestType: string
  institution: string
  /** Demo only, e.g. "Tue, 8 Dec 2026 · Afternoon, 12 – 3 pm (IST)" */
  preferredTime?: string
  rows: EmailRow[]
  message?: string
  replyTo: string
  replyName: string
  receivedAt: string
  logoUrl?: string
  siteName: string
}

export type ConfirmationEmail = {
  firstName: string
  heading: string
  body: string
  preferredTime?: string
  steps: string[]
  supportEmail: string
  logoUrl?: string
  siteName: string
}

const ink = '#111110'
const soft = '#3E3D3A'
const muted = '#6B6A65'
const rule = '#E4E2DC'
const paper = '#F3F2EE'
const raised = '#FFFFFF'
const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace"

/** Everything a visitor typed goes through this before it reaches the HTML. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const nl2br = (s: string) => escapeHtml(s).replace(/\r?\n/g, '<br>')

function header(logoUrl: string | undefined, siteName: string) {
  const brand = logoUrl
    ? `<img src="${escapeHtml(logoUrl)}" width="186" height="48" alt="${escapeHtml(siteName)}" style="display:block;border:0;height:48px;width:186px">`
    : `<span style="font:600 22px/1 ${font};color:${ink};letter-spacing:-0.02em">${escapeHtml(siteName)}</span>`
  return `<tr><td style="padding:28px 32px 20px">${brand}</td></tr>`
}

function shell(preheader: string, inner: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(preheader)}</title>
</head>
<body style="margin:0;padding:0;background:${paper}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${paper}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${raised};border:1px solid ${rule};border-radius:16px">
${inner}
</table>
</td></tr>
</table>
</body>
</html>`
}

function highlight(label: string, value: string) {
  return `<tr><td style="padding:0 32px 24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${ink};border-radius:10px">
<tr><td style="padding:16px 20px">
<div style="font:400 11px/1.4 ${mono};letter-spacing:0.08em;text-transform:uppercase;color:#A8A59D">${escapeHtml(label)}</div>
<div style="font:600 17px/1.4 ${font};color:#FFFFFF;padding-top:4px">${escapeHtml(value)}</div>
</td></tr>
</table>
</td></tr>`
}

/** The email the team gets at support@presentiq.in for each request. */
export function teamEmailHtml(e: TeamEmail) {
  const rows = e.rows
    .map((r) => {
      const value = r.href
        ? `<a href="${escapeHtml(r.href)}" style="color:${ink};text-decoration:underline">${escapeHtml(r.value)}</a>`
        : escapeHtml(r.value)
      return `<tr>
<td style="padding:11px 0;border-top:1px solid ${rule};font:400 14px/1.4 ${font};color:${muted};width:38%;vertical-align:top">${escapeHtml(r.label)}</td>
<td style="padding:11px 0;border-top:1px solid ${rule};font:500 15px/1.4 ${font};color:${ink};vertical-align:top">${value}</td>
</tr>`
    })
    .join('\n')

  const subject = encodeURIComponent(`Your ${e.siteName} ${e.requestType.toLowerCase()}`)
  const replyHref = `mailto:${e.replyTo}?subject=${subject}`

  const inner = `${header(e.logoUrl, e.siteName)}
<tr><td style="padding:0 32px 8px">
<div style="font:400 12px/1.4 ${mono};letter-spacing:0.08em;text-transform:uppercase;color:${muted}">New ${escapeHtml(e.requestType.toLowerCase())}</div>
<h1 style="margin:8px 0 20px;font:600 26px/1.2 ${font};letter-spacing:-0.02em;color:${ink}">${escapeHtml(e.institution)}</h1>
</td></tr>
${e.preferredTime ? highlight('Preferred time', e.preferredTime) : ''}
<tr><td style="padding:0 32px 8px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
</td></tr>
${
  e.message
    ? `<tr><td style="padding:16px 32px 8px">
<div style="font:400 12px/1.4 ${mono};letter-spacing:0.08em;text-transform:uppercase;color:${muted};padding-bottom:8px">Message</div>
<div style="font:400 15px/1.6 ${font};color:${soft};background:${paper};border-radius:10px;padding:14px 16px">${nl2br(e.message)}</div>
</td></tr>`
    : ''
}
<tr><td style="padding:24px 32px 28px">
<a href="${escapeHtml(replyHref)}" style="display:inline-block;background:${ink};color:#FFFFFF;font:600 15px/1 ${font};text-decoration:none;padding:14px 22px;border-radius:8px">Reply to ${escapeHtml(e.replyName)} →</a>
</td></tr>
<tr><td style="padding:16px 32px 24px;border-top:1px solid ${rule};font:400 12px/1.5 ${font};color:${muted}">
Received ${escapeHtml(e.receivedAt)} from the form on the ${escapeHtml(e.siteName)} website. Replying to this email goes straight to ${escapeHtml(e.replyTo)}.
</td></tr>`

  return shell(`${e.requestType}: ${e.institution}`, inner)
}

/** The optional confirmation the visitor gets. */
export function confirmationEmailHtml(e: ConfirmationEmail) {
  const steps = e.steps
    .map(
      (s, i) => `<tr>
<td style="padding:10px 12px 10px 0;border-top:1px solid ${rule};font:400 12px/1.5 ${mono};color:${muted};width:28px;vertical-align:top">${String(i + 1).padStart(2, '0')}</td>
<td style="padding:10px 0;border-top:1px solid ${rule};font:400 15px/1.5 ${font};color:${soft}">${escapeHtml(s)}</td>
</tr>`,
    )
    .join('\n')

  const inner = `${header(e.logoUrl, e.siteName)}
<tr><td style="padding:0 32px 20px">
<h1 style="margin:0 0 12px;font:600 26px/1.2 ${font};letter-spacing:-0.02em;color:${ink}">Hi ${escapeHtml(e.firstName)}, ${escapeHtml(e.heading.charAt(0).toLowerCase() + e.heading.slice(1))}</h1>
<p style="margin:0;font:400 16px/1.6 ${font};color:${soft}">${escapeHtml(e.body)}</p>
</td></tr>
${e.preferredTime ? highlight('You asked for', e.preferredTime) : ''}
<tr><td style="padding:0 32px 24px">
<div style="font:400 12px/1.4 ${mono};letter-spacing:0.08em;text-transform:uppercase;color:${muted};padding-bottom:6px">What happens next</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table>
</td></tr>
<tr><td style="padding:16px 32px 24px;border-top:1px solid ${rule};font:400 13px/1.6 ${font};color:${muted}">
If anything changes, just reply to this email or write to <a href="mailto:${escapeHtml(e.supportEmail)}" style="color:${ink}">${escapeHtml(e.supportEmail)}</a>.<br>— The ${escapeHtml(e.siteName)} team
</td></tr>`

  return shell(`${e.heading} ${e.body}`, inner)
}
