/**
 * Privacy policy and terms — DRAFTS. Facts come from the dossier (§4, §5,
 * §7, §9). Anything that needs a legal or business decision is a visible
 * placeholder and is listed in docs/PLACEHOLDERS.md. Have a lawyer review
 * both pages before the pilot. Do not add compliance claims (dossier §18, §19).
 */
import { PLACEHOLDER, site } from './site'

export type LegalBlock = string | { list: string[] }
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] }
export type LegalDoc = {
  eyebrow: string
  title: string
  summary: string
  updated: string
  draftNote: string
  sections: LegalSection[]
}

const contact = site.contactEmail ?? PLACEHOLDER('privacy contact email')

export const privacyPolicy: LegalDoc = {
  eyebrow: 'Privacy policy',
  title: 'How Present IQ handles personal data.',
  summary:
    'Present IQ checks attendance with a short-lived PIN and a classroom geo-fence. It doesn’t collect biometric data. This page explains what we collect on this website and in the app, why, and who can see it.',
  updated: '6 December 2026',
  draftNote:
    'Draft for legal review. This policy will be finalised before the first pilot, and the placeholders below will be filled in.',
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      blocks: [
        `Present IQ is an attendance and academic-compliance platform for colleges in India, made in Assam. In this policy, “we” and “us” mean ${PLACEHOLDER('legal entity name and registered address')}.`,
        'This policy covers two things: this website, and the Present IQ app when a college uses it.',
      ],
    },
    {
      id: 'website',
      title: 'This website',
      blocks: [
        'If you fill in the pilot form, we collect:',
        {
          list: [
            'Your name and role',
            'Your institution, and its city and state',
            'The approximate number of students',
            'Your email address',
            'Your phone number and a message, if you choose to add them',
            'For a demo, the day and time of day you’d prefer, if you choose them',
          ],
        },
        `We use these details only to reply to you and to arrange a walkthrough or demo. Each request is stored on our server so it isn’t lost, and sent to our team by email through Resend.`,
        'This website does not set advertising or analytics cookies, and it does not load third-party trackers. Fonts are served from our own domain.',
        `Our hosting provider (${PLACEHOLDER('confirm host')}) may keep standard server logs, such as IP address and browser type, for security and to keep the site running.`,
      ],
    },
    {
      id: 'app-data',
      title: 'Data in the Present IQ app',
      blocks: [
        `When a college uses Present IQ, the college decides whose data goes into the register. ${PLACEHOLDER('confirm the roles of the college and Present IQ under applicable law')}`,
        'To run attendance and eligibility tracking, the app uses:',
        {
          list: [
            'Student details: name, roll number, class, section and subjects',
            'Staff and student accounts: email address and sign-in details',
            'Attendance records for each lecture, with a status of Verified, Pending, Absent or Cancelled',
            `The phone’s location at the moment of check-in, used to confirm the student is inside the classroom geo-fence (${PLACEHOLDER('what is stored, and for how long')})`,
            'Timetable photos or PDFs that a teacher or student chooses to upload, so the AI parser can read them',
            'Phone numbers of students and parents, if the college turns on SMS or WhatsApp alerts',
          ],
        },
        'Present IQ does not collect fingerprints, face scans or any other biometric data.',
      ],
    },
    {
      id: 'use',
      title: 'How the data is used',
      blocks: [
        {
          list: [
            'To record attendance for each lecture and work out each student’s percentage per subject',
            'To show students, staff and departments where they stand, and flag anyone heading below the threshold',
            'To send alerts the college has turned on',
            'To produce attendance reports for the institution',
          ],
        },
        PLACEHOLDER('confirm: we do not sell personal data or use it for advertising'),
      ],
    },
    {
      id: 'processors',
      title: 'Services that process data for us',
      blocks: [
        {
          list: [
            'Google Firebase, for sign-in, the database, file storage, server functions and notifications. The app is configured for Google’s asia-south1 (Mumbai) region.',
            'Google Gemini, called from our server, to read uploaded timetables',
            `An SMS and WhatsApp provider for alerts (${PLACEHOLDER('confirm provider')})`,
            'Resend, to email this website’s form requests to our team',
          ],
        },
      ],
    },
    {
      id: 'access',
      title: 'Who can see what',
      blocks: [
        'Access depends on the role:',
        {
          list: [
            'Students see only their own attendance',
            'Teachers see their own classes',
            'Heads of department see their department',
            'Admins see their institution',
          ],
        },
        `Manual changes, such as overrides and swipe roll calls, are audit-logged, so the attendance trail is tamper-evident. AI keys are kept on the server, never inside the app. ${PLACEHOLDER('encryption and backup details')}`,
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      blocks: [
        PLACEHOLDER(
          'retention periods for website enquiries, attendance records and location data',
        ),
      ],
    },
    {
      id: 'rights',
      title: 'Your choices',
      blocks: [
        'If you’re a student or staff member, your college manages your record, so start with your college for most requests.',
        `You can also ask us to access, correct or delete personal data we hold about you by writing to ${contact}. ${PLACEHOLDER('confirm process and response times under India’s data protection law')}`,
        'The app includes a way to delete your account.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      blocks: [
        'We’ll update this page when our practices change, and show the date of the latest version at the top.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      blocks: [
        `Questions about privacy: ${contact}. ${PLACEHOLDER('grievance officer, if required')}`,
      ],
    },
  ],
}

export const termsOfUse: LegalDoc = {
  eyebrow: 'Terms of use',
  title: 'The terms for using this website.',
  summary:
    'These terms cover the Present IQ website and the pilot application form. Colleges that use the Present IQ app will sign a separate agreement.',
  updated: '6 December 2026',
  draftNote: 'Draft for legal review. These terms will be finalised before the first pilot.',
  sections: [
    {
      id: 'about',
      title: 'About these terms',
      blocks: [
        `By using this website you agree to these terms. The website is run by ${PLACEHOLDER('legal entity name')}.`,
      ],
    },
    {
      id: 'in-development',
      title: 'A product in development',
      blocks: [
        'Present IQ is still being built. The features on this website describe how the product works or is planned to work, and they may change.',
        'The screens, names, roll numbers and percentages shown on this website are illustrations with sample data. They are not real students or real colleges.',
      ],
    },
    {
      id: 'pilot',
      title: 'Pilot applications',
      blocks: [
        'Sending the pilot form doesn’t create a contract, and we may not be able to include every college in the first pilot. A college that joins the pilot will agree separate terms with us.',
      ],
    },
    {
      id: 'use',
      title: 'Using this website',
      blocks: [
        'Please don’t try to break, overload or gain unauthorised access to the website, and don’t use the form to send spam or other people’s details without their permission.',
      ],
    },
    {
      id: 'ip',
      title: 'Names, logos and content',
      blocks: [
        'The Present IQ name, logo, illustrations and the text on this website belong to Present IQ. You’re welcome to link to the website.',
      ],
    },
    {
      id: 'liability',
      title: 'Liability',
      blocks: [PLACEHOLDER('warranty and limitation-of-liability wording, after legal review')],
    },
    {
      id: 'law',
      title: 'Governing law',
      blocks: [PLACEHOLDER('governing law and jurisdiction')],
    },
    {
      id: 'contact',
      title: 'Contact',
      blocks: [`Questions about these terms: ${contact}.`],
    },
  ],
}
