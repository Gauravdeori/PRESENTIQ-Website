# Decisions: mockup vs dossier

Rule applied throughout: the mockup (`design/present-iq-landing-mockup.html`) decides how the site looks, and the dossier (`docs/Present_IQ_Complete_Dossier.pdf`, Dec 2026) decides what is true. Each place where the mockup's copy had to change, or where a judgement call was needed, is listed below with the dossier section that drove it.

## 1. Pricing (dossier §11, §19)

The pricing section was removed at the owner's request (December 2026). The site now says only what is in §11 in general terms: an annual subscription for the institution, with no hardware, installation or per-device fees. Prices are shared on the walkthrough (FAQ, "How much does it cost?"). No prices appear in the JSON-LD either.

If pricing comes back, note that the dossier has two conflicting tables (Shark Arena '26 deck vs. landing page). §19 says to pick one source of truth before publishing either.

## 2. Offline fallback (dossier §4, §10)

The mockup says that with no signal "the offline fallback saves the check-in on the student's phone" and later syncs. The dossier describes the fallback differently: **Mode B is a swipe roll call run by the teacher** (swipe right = Present, left = Absent). It is used when GPS is weak, there is no internet, or a student has no smartphone, and every manual entry is audit-logged.

Changed:

- How it works, step 2: the last sentence now describes the teacher's swipe roll call.
- Comparison table, "No signal in the room" row, Present IQ column: "Offline fallback, syncs later" → "Swipe roll call fallback, audit-logged".
- FAQ "What if there's no internet in the classroom?": rewritten to match Mode B.

## 3. Check-ins from outside the fence (dossier §4)

The mockup says that a PIN shared outside the room "is rejected". The dossier says that such a check-in is **rejected or held as Pending** for the teacher to review.

- FAQ "How does Geo-PIN stop proxy attendance?": now mentions Pending review.
- How it works, step 2: adds one sentence on Pending. This folds the dossier's fourth step ("Verified or Pending") into the mockup's three-step layout.
- The hero's "Check-in rejected" alert card is unchanged, because rejection is one of the two valid outcomes.

## 4. How the percentage is calculated (dossier §5, §6)

The FAQ now says that cancelled classes are excluded from the calculation, and that the threshold defaults to 75% and can be configured. Both facts come from the dossier. The mockup only said "attended ÷ held".

## 5. Who can see records (dossier §5)

The FAQ answer adds the Department (HoD) role, which the dossier lists between Institution admin and Teacher.

## 6. Build status labels (dossier §1, §19)

§19 says: "Geo-PIN faculty flow and admin dashboards: finish the build, or label them 'in development' anywhere they're shown". §1 lists both as IN DEVELOPMENT and the pilot as PLANNED.

- A small mono "In development" tag sits on the Admin card and in the How-it-works header. The tag uses ink and muted styles, not the accent colour.
- The pilot is always described as upcoming, never as running.

## 7. NAAC wording (dossier §5, §18, §19)

- The mockup's admin copy "export reports ready for NAAC documentation" becomes "export NAAC-oriented reports" (the dossier's wording in §1 and §5).
- "NAAC-ready reports" is used in the product section, because the dossier's landing-page copy uses it. §19 says to keep it only if the export really matches NAAC documentation needs, so it is tracked in `PLACEHOLDERS.md`. The wording is centralised in `content/site.ts` (`claims.naacReports`).
- "NAAC Criteria 2.7" is not used anywhere (§18).

## 8. Report export formats (dossier §5, §19)

The mockup shows "PDF · XLSX". The dossier confirms PDF ("one-click NAAC-oriented PDF reports") but says that "PDF · XLSX" is a placeholder. The admin card shows just "PDF" until other formats are confirmed.

## 9. Contact, links and calls to action

- The mockup's `hello@presentiq.in` is not confirmed. The FAQ and footer now show a visible `[PLACEHOLDER: contact email]`.
- Every `mailto:` CTA ("Apply for the pilot", "Book a demo", "Talk to us", "Choose …") now leads to `/pilot`, which holds the application form. "Book a demo" and the plan buttons pre-select the matching intent through a query string.
- There is no "Log in" link. The owner asked for it to be removed; the site is for colleges evaluating Present IQ, not for app users.
- The footer's Privacy and Terms links pointed to `#top`. Because the pilot form collects personal data, they now go to `/privacy` and `/terms` stub pages. These carry visible placeholders and are marked `noindex` until real text exists.

## 10. Copy details

- Footer brand line: "Attendance, analytics and compliance — all in one place." (em dash, as in the dossier tagline and the build prompt; the mockup used a comma).
- Footer bottom line: "© 2026 Present IQ · Made in Assam".
- Feature name capitalised as "Eligibility Tracker" everywhere (dossier §5, §17).
- Wording in the comparison follows dossier §10: no "only system" claims, and nothing that reads as if Present IQ debars students.

## 11. Things deliberately left out

- CTII, Dibrugarh University, incubation and the seed grant (build prompt, dossier §15 and §17).
- Every claim in dossier §18.
- Market figures (AISHE) and value figures (~15 hrs, ~24 hrs): they are true, but they are not in the mockup, and adding sections would change the approved design.
- Testimonials, logos, user counts, ratings and uptime claims: none exist.

## 12. Technical choices

- Next.js 16.5 (App Router) and React 19.3. TypeScript is pinned to 6.0 because `eslint-config-next@16.5` supports TypeScript only below 6.1. ESLint is on 9 for the same plugin compatibility.
- `motion` v15 (`motion/react`) for animation.
- Lenis smooth scroll and the preloader from the earlier build prompt (dossier §15) are not used. This prompt forbids preloaders and scroll-jacking.

## 13. Accent colour

The accent means only "absent / rejected / at risk" (build prompt, dossier §15) and is never decoration.

## 14. The home page as a story

The home page is told in chapters, numbered in the eyebrows. Facts in each chapter come from these dossier sections:

| Chapter                 | Source                                                                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01 Why we built it      | §1, §3 (pain points, origin as a student app), §9 (team). The founders' names are now public on the site. **Confirm this is wanted.**                                                                  |
| 02–04 How, product, 75% | Unchanged from the first build (§4, §5, §6)                                                                                                                                                            |
| 05 What it gives back   | §3 figures only. "~15 hrs" = 4.5 min (midpoint of 2–7 min) × 200 lectures. "~24 hrs" = 3 days × 8 hrs. Both are labelled as estimates, with the basis shown, and the page says the pilot will measure. |
| 06 Privacy by design    | §4, §5, §7 (roles, audit log, server-side AI, no biometrics)                                                                                                                                           |
| 07 Who it's for         | §8 (AISHE 2023–24 figures, with the source on the page)                                                                                                                                                |
| 08 What's next          | §10 (pilot: 5 institutions, ~5,000 students, what it tests) and §16 (roadmap, labelled "plans, not promises")                                                                                          |

None of the §18 claims are used. CTII, the university, incubation and the grant are still not mentioned.

## 15. Floating top bar

The header is a rounded bar inset from the page edges. It overlaps the top of each page; pages pad by `--header-h`. Once the page scrolls, the bar gains a blur and a soft shadow, and a thin ink line along its bottom edge shows reading progress. That line only appears in browsers that support scroll-driven animations, and only when reduced motion is off. On desktop, the active chapter is highlighted as you scroll. On mobile, the menu opens as a floating panel under the bar.

`content-visibility: auto` was removed from the sections. It made the nav's anchor jumps land in the wrong place, because sections that hadn't been drawn yet had estimated heights.

## 16. Privacy policy and terms are drafts

`/privacy` and `/terms` are full drafts written from the dossier. They are marked "Draft for legal review" on the page and set to `noindex` until a lawyer has reviewed them. They make no compliance claims (no "DPDP compliant"). Every open business or legal decision is a visible placeholder; see `docs/PLACEHOLDERS.md`.

## 17. CTII incubation is now on the site

The build prompt said not to mention CTII, Dibrugarh University, incubation or the seed grant. The owner later asked for the incubation to be shown, so it now appears in chapter 01 (next to the team) and in the footer. The wording follows dossier §13 and uses the official name: "Centre for Technology Innovation and Incubation (CTII), Dibrugarh University". The seed grant is still not mentioned.

## 18. Contact and email delivery

The contact address is `support@presentiq.in`. It's used in the FAQ, the footer, the request page, the legal pages and the JSON-LD. Form requests are emailed to support@presentiq.in through Resend (`RESEND_API_KEY`), with EmailJS kept as an optional alternative (see `docs/EMAILJS.md`). The emails use the HTML templates in `lib/email-templates.ts`.

## 19. Logo

The owner supplied the logo (pixel-art calendar with a graduation cap and a green check, and a "PresentIQ" wordmark with "IQ" in blue). The original is kept in `assets/brand/present-iq-logo-source.jpg`; the transparent cut-outs (`mark.png`, `wordmark.png`) were made from it. It's used in the header, footer, comparison table, favicon, Apple touch icon, social share images, JSON-LD and emails. The logo's blue and green stay inside the logo; the site's own palette is unchanged, and red still only means absent or rejected.

## 20. Removed to keep the site focused

At the owner's request, things that repeated other parts of the page were removed:

- The scrolling feature ticker under the hero (it repeated the nav and animated constantly on phones)
- The black announcement bar above the header (it repeated the "Apply for the pilot" call to action)
- The "0 machines" card in chapter 05 (the hero and the comparison table already say it)
- The large faded "Present IQ" text at the bottom of the footer (the logo does that job now)
- Visible placeholders for social links and extra report formats: they're hidden until there's something real to show

Placeholders in the privacy policy and terms stay, because those need real legal answers before launch.
