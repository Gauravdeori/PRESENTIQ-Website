/** FAQ — answers checked against the dossier (§4, §5, §9, §16, §19). */
export type FaqItem = { question: string; answer: string }

export const faq: FaqItem[] = [
  {
    question: 'Do students need any special hardware?',
    answer:
      'No. Students check in on the smartphones they already own. The college doesn’t need to install readers, scanners or cards.',
  },
  {
    question: 'How does Geo-PIN stop proxy attendance?',
    answer:
      'The PIN only works for five minutes, and it only counts inside the geo-fence the teacher sets, which can be 5 to 50 metres. If someone outside the classroom enters a shared PIN, that check-in is rejected or held as Pending for the teacher to review.',
  },
  {
    question: 'What if there’s no internet in the classroom?',
    answer:
      'The teacher switches to swipe roll call: swipe right for Present, left for Absent. It also covers weak GPS, and every manual entry is audit-logged.',
  },
  {
    question: 'What about students who don’t have a smartphone?',
    answer:
      'They’re marked through the same swipe roll call, so nobody is left out of the register.',
  },
  {
    question: 'How is the 75% figure calculated?',
    answer:
      'For each subject, it’s the classes attended divided by the classes held. Cancelled classes don’t count. The figure updates after every session, so students and staff always see today’s number. The threshold defaults to 75% and can be configured.',
  },
  {
    question: 'Does Present IQ collect biometric data?',
    answer:
      'No. There are no fingerprints or face scans. Presence is checked with a short-lived PIN and the phone’s location at the moment of check-in.',
  },
  {
    question: 'Who can see a student’s records?',
    answer:
      'Access depends on the role. Students see only their own attendance, teachers see their own classes, heads of department see their department, and admins see their institution.',
  },
  {
    question: 'Is Present IQ running in colleges today?',
    answer:
      'Not yet. The student app works today, and the Geo-PIN session flow and admin dashboards are in development. The first pilot is planned with 5 institutions and about 5,000 students.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Present IQ is an annual subscription for the institution, with no hardware, installation or per-device fees. We share pricing on the walkthrough, based on the size of your college.',
  },
]
