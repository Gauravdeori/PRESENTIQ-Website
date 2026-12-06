# Placeholders to fill before launch

Every item below appears on the site as a visible `[PLACEHOLDER: …]`, or is a decision the site is waiting on. Nothing here was guessed.

## Site-wide

| What                        | Where                              | Notes                                                                  |
| --------------------------- | ---------------------------------- | ---------------------------------------------------------------------- |
| Domain                      | `.env` → `NEXT_PUBLIC_SITE_URL`    | Used for canonical URLs, the sitemap, Open Graph and JSON-LD           |
| Social links                | `content/site.ts` → `site.social`  | Footer and JSON-LD `sameAs`; hidden while empty                        |
| Real product screenshots    | `components/art/*`                 | All screens are illustrations with sample data                         |
| Report export formats       | `content/site.ts` → `reportExport` | Shows "PDF" only; add other formats once confirmed                     |
| "NAAC-ready" wording        | Product section                    | Confirm the wording is acceptable (see DECISIONS §7)                   |
| Founders' names on the site | `content/site.ts` → `story.team`   | Gaurav Deori and Arjun Bora are named in chapter 01. Confirm or remove |

## Demo and pilot requests

Working: every request is emailed to support@presentiq.in through Resend and saved to `.data/leads.ndjson` (`npm run leads`). Still to do:

- **When deploying**, add `RESEND_API_KEY` (and `LEADS_TO_EMAIL=support@presentiq.in`) to the host's environment settings. `.env` is not committed, so the live site won't have the key otherwise.
- **Verify presentiq.in in Resend** (Domains → Add domain, then add the DNS records it shows). Then set `LEADS_FROM_EMAIL=Present IQ <hello@presentiq.in>`. Until then, emails come from `onboarding@resend.dev`, and Resend only delivers to the address the Resend account is registered with.
- **Visitor confirmations:** after verifying the domain, set `LEADS_SEND_CONFIRMATION=true`.
- **Logo in emails:** appears once `NEXT_PUBLIC_SITE_URL` is the live `https://` domain.

## Privacy policy (`content/legal.ts`)

- Legal entity name and registered address
- Privacy contact email
- Roles of the college and Present IQ under applicable law
- What location data is stored at check-in, and for how long
- Confirmation that personal data is not sold or used for advertising
- SMS/WhatsApp provider
- Hosting provider
- Encryption and backup details
- Retention periods (website enquiries, attendance records, location data)
- Process and response times for access, correction and deletion requests under India's data protection law
- Grievance officer, if required

## Terms of use (`content/legal.ts`)

- Legal entity name
- Warranty and limitation-of-liability wording
- Governing law and jurisdiction

## Open questions

- LMS/ERP integrations are on the roadmap for V3.5+ (dossier §16). Don't promise them sooner.
- Both legal pages are `noindex` until reviewed. Remove `robots` from `app/privacy/page.tsx` and `app/terms/page.tsx`, and add them to `app/sitemap.ts`, once they're final.
