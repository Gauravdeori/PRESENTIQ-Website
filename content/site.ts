/**
 * Site-wide copy. Every string shown on the page lives in content/*.ts so
 * copy edits never touch layout. Facts are checked against
 * docs/Present_IQ_Complete_Dossier.pdf — see docs/DECISIONS.md for changes
 * from the mockup and docs/PLACEHOLDERS.md for unconfirmed values.
 */

export const PLACEHOLDER = (what: string) => `[PLACEHOLDER: ${what}]`

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
)

export const site = {
  name: 'Present IQ',
  title: 'Present IQ — Zero-hardware attendance & UGC 75% compliance for colleges',
  description:
    'Present IQ checks that students are in the room with a five-minute PIN and a classroom geo-fence, with no hardware to install, and tracks every student’s UGC 75% status live, per subject.',
  tagline: 'Attendance, analytics and compliance — all in one place.',
  locale: 'en_IN',
  contactEmail: 'support@presentiq.in' as string | null,
  /** Dossier §13. Use the official name: "Innovation and Incubation". */
  incubation: {
    centre: 'CTII',
    centreFull: 'Centre for Technology Innovation and Incubation',
    university: 'Dibrugarh University',
  },
  /** Social profiles — none confirmed yet */
  social: [] as { label: string; href: string }[],
} as const

/** Wording that depends on confirmation (dossier §19) is centralised here. */
export const claims = {
  naacReports: 'NAAC-ready reports',
  reportExport: 'PDF',
} as const

export const nav = {
  links: [
    { label: 'Story', href: '/#story', id: 'story' },
    { label: 'How it works', href: '/#how', id: 'how' },
    { label: 'Product', href: '/#product', id: 'product' },
    { label: 'Privacy', href: '/#privacy', id: 'privacy' },
    { label: 'FAQ', href: '/#faq', id: 'faq' },
  ],
  cta: { label: 'Book a demo', href: '/pilot?intent=demo' },
}

export const hero = {
  status: 'Zero-hardware attendance for Indian colleges',
  headline: { lead: 'Roll call, without the', struck: 'roll call.' },
  lede: 'Present IQ checks that students are in the room using a PIN that only works for five minutes and a geo-fence around the classroom, with no machines at the door. Then it tracks every student’s 75% status, live, for the whole semester.',
  primaryCta: { label: 'Apply for the pilot', href: '/pilot' },
  secondaryCta: { label: 'See how Geo-PIN works', href: '/#how' },
  stats: [
    { value: '0', label: 'devices to install' },
    { value: '5 min', label: 'PIN lifetime' },
    { value: '5–50 m', label: 'geo-fence radius' },
  ],
  art: {
    mapLabel: 'Geo-fence · Block C',
    room: { label: 'Room', number: '204' },
    radius: '20 m',
    rejected: {
      title: 'Check-in rejected',
      body: 'CSE24-31 entered the correct PIN, but from 1.2 km outside the fence.',
    },
    session: {
      status: 'Live session',
      course: 'CSE 501 · Operating Systems',
      present: 46,
      enrolled: 58,
      presentLabel: 'In',
      pin: '7249',
      expiresLabel: 'Expires in',
      expiresSeconds: 252,
      lifetimeSeconds: 300,
      location: 'Room 204 · 20 m',
    },
    description:
      'Illustration: a geo-fence of 20 metres around Room 204 in Block C. Ten students are checked in inside the fence. One check-in from 1.2 km away is rejected. A live Operating Systems session shows PIN 7249, 46 of 58 students in, expiring in 4 minutes 12 seconds.',
  },
}

export const story = {
  eyebrow: '01 — Why we built it',
  heading: 'Being on campus isn’t the same as being in the 2 PM lecture.',
  lead: 'Exam eligibility is worked out per subject, per lecture. Most colleges still track it with a paper register or a spreadsheet, and the real numbers only appear when the semester is almost over.',
  origin:
    'Present IQ began as a student app for tracking your own attendance against the 75% line. Seen from the staff room, the problem is bigger: the register itself is slow, easy to fake and counted too late. So we’re rebuilding the register.',
  pains: [
    {
      figure: '2–7 min',
      label: 'of every lecture',
      body: 'Calling out names takes teaching time from every class, every day.',
    },
    {
      figure: 'Proxy',
      label: 'is easy',
      body: 'Paper registers get signed for absent friends, and static QR codes get passed around on WhatsApp.',
    },
    {
      figure: '~3 days',
      label: 'per department',
      body: 'Listing students barred for low attendance means manual spreadsheet work at the end of term, and last-minute disputes.',
    },
    {
      figure: 'Paper',
      label: 'is hard to verify',
      body: 'During NAAC inspections, paper records are hard to check and easy to question.',
    },
  ],
  team: {
    lead: 'Made in Assam by',
    people: [
      { name: 'Gaurav Deori', role: 'Founder' },
      { name: 'Arjun Bora', role: 'Co-founder' },
    ],
  },
  compare: {
    heading: 'Until now, colleges had two choices: slow or expensive.',
    body: 'Paper registers are easy to proxy and get added up by hand when the semester ends. Biometric gates mean buying machines, queues at the door and ongoing maintenance. Present IQ uses the phones students already carry.',
  },
  table: {
    caption: 'How Present IQ compares with paper registers and biometric or RFID systems',
    criteriaLabel: 'Criteria',
    columns: ['Paper register', 'Biometric / RFID', 'Present IQ'] as const,
    rows: [
      {
        criterion: 'Hardware to buy',
        values: ['None', 'A machine at every door', 'None. Students’ own phones'],
      },
      {
        criterion: 'Stops proxy attendance',
        values: ['No', 'At the door only', 'PIN + geo-fence, every lecture'],
      },
      {
        criterion: '75% status',
        values: ['Known at semester end', 'Needs separate reporting', 'Live, per subject'],
      },
      {
        criterion: 'Audit reports',
        values: ['Compiled by hand', 'Export, then reformat', 'Generated from live records'],
      },
      {
        criterion: 'No signal in the room',
        values: ['Unaffected', 'Varies by device', 'Swipe roll call fallback, audit-logged'],
      },
    ],
  },
}

export const howItWorks = {
  eyebrow: '02 — How Geo-PIN works',
  heading: 'Attendance in three steps, all done inside one lecture.',
  status: 'In development · pilot planned',
  steps: [
    {
      number: '01',
      title: 'The teacher opens a session',
      body: 'One tap creates a PIN that stops working after five minutes, plus a geo-fence around the classroom that can be set anywhere from 5 to 50 metres.',
    },
    {
      number: '02',
      title: 'Students check in on their phones',
      body: 'A check-in counts only if the PIN and the student’s location both match, so a friend in the hostel can’t mark you present. If the PIN is right but the location isn’t, the teacher reviews it. With no signal, the teacher switches to a swipe roll call, and every manual entry is audit-logged.',
    },
    {
      number: '03',
      title: 'The register updates itself',
      body: 'Each student’s percentage for that subject is recalculated straight away. Anyone dropping toward 75% gets flagged, both to them and to the department.',
    },
  ],
}

export const product = {
  eyebrow: '03 — The product',
  heading: 'One register, with a view for each person who uses it.',
  body: 'Admins, teachers and students all work from the same live records. Each role sees only what it needs.',
  admin: {
    eyebrow: 'Admin',
    status: 'In development',
    title: 'See the whole department on one screen.',
    body: 'A risk heatmap lays out every section and subject together, so you can spot trouble weeks before exams. When it’s time, export NAAC-oriented reports.',
    stats: [
      { label: 'Sections tracked', value: '6', key: 'sections' },
      { label: 'Subject-sections below 75%', value: '6', key: 'below', risk: true },
      { label: 'Report export', value: claims.reportExport, key: 'export' },
    ],
  },
  teacher: {
    eyebrow: 'Teacher',
    title: 'Start a session in one tap',
    body: 'Take a photo of the printed routine and the AI parser turns it into your timetable. After that, every lecture is ready for a Geo-PIN session.',
  },
  student: {
    eyebrow: 'Student · Eligibility Tracker',
    title: 'No surprises at exam time',
    body: 'Students see where they stand in every subject and exactly how many classes it takes to recover.',
  },
}

export const ruleBand = {
  eyebrow: '04 — UGC 75% rule',
  heading: 'Found out every week, not from the NC/DC list.',
  body: 'Present IQ recalculates attendance for every subject after each session. Students who are slipping get flagged while they still have time to recover.',
}

export const impact = {
  eyebrow: '05 — What it gives back',
  heading: 'Time back for teachers. Early warning for students. Evidence for audits.',
  stats: [
    {
      value: 15,
      prefix: '~',
      suffix: ' hrs',
      label: 'of teaching time back for each teacher, every year',
      basis: 'About 4.5 minutes saved per lecture × 200 lectures',
    },
    {
      value: 24,
      prefix: '~',
      suffix: ' hrs',
      label: 'of staff time saved per department, each semester',
      basis: 'About 3 days × 8 hours of NC/DC spreadsheet work',
    },
  ],
  note: 'Estimates based on the figures shown. The pilot will measure the real numbers.',
  points: [
    {
      title: 'Proxy stops at the lecture, not the gate',
      body: 'Every check-in needs the live PIN and a location inside that classroom’s fence.',
    },
    {
      title: 'Students hear early enough to recover',
      body: 'Flags arrive while there are still classes left to attend, not when the NC/DC list is out.',
    },
    {
      title: 'Audits run on records, not paperwork',
      body: 'A tamper-evident attendance trail, with reports generated from the live register.',
    },
  ],
}

export const privacySection = {
  eyebrow: '06 — Privacy by design',
  heading: 'Proof of attendance, without anyone’s fingerprints.',
  body: 'Present IQ verifies presence with as little personal data as it can. There’s nothing to scan, and nothing biometric to store.',
  uses: {
    title: 'What it uses',
    items: [
      'Name, roll number and class details, so the register knows who you are',
      'Attendance records for each lecture',
      'A location check when you check in, to confirm you’re inside the classroom fence',
      'Timetable photos you choose to upload, so the AI parser can read them',
    ],
  },
  never: {
    title: 'What it never needs',
    items: ['Fingerprints', 'Face scans', 'ID cards or RFID tags', 'A machine at the door'],
  },
  principles: [
    {
      title: 'Each role sees only what it needs',
      body: 'Students see their own attendance. Teachers see their own classes. Heads of department see their department, and admins see their institution.',
    },
    {
      title: 'Every manual change is on the record',
      body: 'Overrides and swipe roll calls are audit-logged, so the attendance trail is tamper-evident.',
    },
    {
      title: 'AI runs on the server',
      body: 'Timetable photos are parsed by a server-side function. No AI keys are stored inside the app on your phone.',
    },
  ],
  link: { label: 'Read the privacy policy', href: '/privacy' },
}

export const audience = {
  eyebrow: '07 — Who it’s for',
  heading: 'Built for the colleges that big ERPs don’t serve well.',
  stats: [
    { value: '48,000+', label: 'colleges in India, plus 1,289 universities' },
    { value: '~32,500', label: 'private unaided colleges, averaging about 490 students each' },
    { value: 'Assam & NE', label: 'where we’re starting, in our own region' },
  ],
  source: 'Source: AISHE 2023–24 (All India Survey on Higher Education)',
  fit: {
    title: 'A good fit if your college',
    items: [
      'Runs attendance on paper or Excel today',
      'Has roughly 300 to 4,500 students',
      'Can’t justify a ₹2–10 lakh ERP system',
      'Is a private or provincialised college outside the big metros',
    ],
  },
}

export const nextSteps = {
  eyebrow: '08 — What’s next',
  heading: 'Prototype built. Pilot next.',
  body: 'The student app works today. The Geo-PIN session flow and admin dashboards are being built now. Then we take Present IQ into real classrooms.',
  pilot: {
    tag: 'Planned',
    title: 'The first pilot',
    scale: [
      { value: '5', label: 'institutions' },
      { value: '~5,000', label: 'students' },
    ],
    testsTitle: 'What it will test',
    tests: [
      'How accurate GPS is inside concrete buildings',
      'How reliable the swipe roll call fallback is',
      'How much time is actually saved',
    ],
  },
  roadmap: {
    title: 'Where it goes after that',
    note: 'Plans, not promises. The order may change.',
    phases: [
      {
        phase: 'Now',
        title: 'Attendance & compliance',
        body: 'Dual-mode attendance, dashboards, the compliance engine, Eligibility Tracker, AI timetable import',
      },
      { phase: 'V2.0', title: 'Academics', body: 'Timetable and internal marks' },
      { phase: 'V2.5', title: 'Campus admin', body: 'Fees, digital ID and communication' },
      { phase: 'V3.0', title: 'Campus life', body: 'Library, hostel and placement' },
      {
        phase: 'V3.5+',
        title: 'Connected campus',
        body: 'AI insights, LMS integration and ERP connectors',
      },
    ],
  },
}

export const faqSection = {
  eyebrow: '09 — FAQ',
  heading: 'Questions, answered.',
  contactLead: 'Have a question that isn’t here? Write to us at',
}

export const pilotCta = {
  heading: 'Run Present IQ in your department next semester.',
  body: 'We’re bringing on a small group of colleges for our first pilot. Tell us about your campus and we’ll set up a walkthrough.',
  primary: { label: 'Apply for the pilot', href: '/pilot' },
  secondary: { label: 'Book a demo', href: '/pilot?intent=demo' },
}

export const footer = {
  columns: [
    {
      title: 'The story',
      links: [
        { label: 'Why we built it', href: '/#story' },
        { label: 'How it works', href: '/#how' },
        { label: 'Product', href: '/#product' },
        { label: 'What’s next', href: '/#next' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Pilot programme', href: '/pilot' },
        { label: 'Book a demo', href: '/pilot?intent=demo' },
        { label: 'Contact', href: '/pilot?intent=question' },
      ],
    },
    {
      title: 'Trust',
      links: [
        { label: 'Privacy by design', href: '/#privacy' },
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms of use', href: '/terms' },
      ],
    },
  ],
  copyright: '© 2026 Present IQ',
  madeIn: 'Made in Assam',
}
