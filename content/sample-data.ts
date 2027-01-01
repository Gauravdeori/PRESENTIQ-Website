/**
 * Sample data for the illustrations. None of this is customer data; every
 * place it appears is labelled as sample or illustrative.
 */

export const sampleLabel = 'Sample'

/** Hero map — student dots inside a 340×340 fence box (px from top-left). */
export const fenceDots: { x: number; y: number; verified?: boolean }[] = [
  { x: 115, y: 75 },
  { x: 195, y: 65, verified: true },
  { x: 260, y: 115 },
  { x: 55, y: 155 },
  { x: 270, y: 185 },
  { x: 85, y: 245 },
  { x: 155, y: 257 },
  { x: 225, y: 250 },
  { x: 65, y: 105 },
  { x: 250, y: 235 },
]

/** How it works, step 3 — register rows. */
export const registerRows: {
  name: string
  value: string
  from?: string
  state: 'ok' | 'updated' | 'flagged'
}[] = [
  { name: 'Ananya B.', value: '88%', state: 'ok' },
  { name: 'Rituraj G.', from: '74.3', value: '75.0%', state: 'updated' },
  { name: 'Priyanka D.', value: '91%', state: 'ok' },
  { name: 'Bikash S.', value: '68% · flagged', state: 'flagged' },
]

/** Admin risk heatmap — 6 sections × 12 subjects, attendance %. */
export const heatmap = {
  title: 'CSE · Odd semester',
  subjectsLabel: '12 subjects',
  sections: ['5A', '5B', '5C', '3A', '3B', '1A'],
  values: [
    [91, 88, 84, 79, 93, 86, 72, 88, 90, 85, 87, 92],
    [86, 81, 77, 70, 89, 83, 85, 90, 82, 79, 88, 84],
    [94, 90, 88, 85, 92, 91, 87, 93, 89, 90, 86, 91],
    [78, 74, 69, 76, 82, 80, 71, 79, 84, 77, 73, 81],
    [88, 85, 83, 81, 90, 87, 84, 86, 80, 92, 85, 89],
    [92, 89, 86, 90, 94, 88, 91, 87, 93, 90, 95, 86],
  ],
  legend: [
    { label: '85%+', band: 'high' },
    { label: '75–85%', band: 'mid' },
    { label: 'Below 75%', band: 'low' },
  ] as const,
}

export type HeatBand = 'high' | 'mid' | 'low'
export function heatBand(value: number): HeatBand {
  if (value >= 85) return 'high'
  if (value >= 75) return 'mid'
  return 'low'
}

/** Teacher card — AI-parsed routine. */
export const routine = {
  file: 'routine_sem5.jpg',
  status: 'Parsed by AI · 4 of 22',
  rows: [
    { day: 'Mon', time: '10:00', subject: 'Operating Systems · R204' },
    { day: 'Mon', time: '11:00', subject: 'DBMS · Lab 2' },
    { day: 'Tue', time: '09:00', subject: 'Computer Networks · R108' },
    { day: 'Tue', time: '10:00', subject: 'Compiler Design · R204' },
  ],
}

/** Student card — Eligibility Tracker. */
export const eligibility = {
  threshold: 75,
  subjects: [
    { name: 'Operating Systems', attended: 23, held: 28 },
    { name: 'Computer Networks', attended: 29, held: 32 },
    { name: 'DBMS', attended: 21, held: 30 },
  ],
}

/** Classes needed in a row to reach the threshold (dossier §5 example: 21/30 → 6). */
export function classesToRecover(attended: number, held: number, threshold = 75) {
  const t = threshold / 100
  if (held === 0 || attended / held >= t) return 0
  return Math.ceil((t * held - attended) / (1 - t))
}

/** UGC band — weekly attendance for one student in one subject. */
export const weekly = {
  title: 'DBMS · CSE24-31 · weekly attendance',
  /** Chart floor/ceiling in % — the bars start at 50%. */
  floor: 50,
  ceiling: 100,
  threshold: 75,
  values: [92, 88, 86, 81, 78, 74, 71, 73, 77, 80, 83, 85, 84, 86],
  startLabel: 'Week 1',
  endLabel: 'Week 14',
  note: 'Flagged in week 6 · recovered by week 9',
}

/** Pilot CTA — decorative register grid, 14 columns × 8 rows. */
export const registerGrid =
  'PPPPPAPPPPPPPPPPPPPAPPPPPPPPPPAPPPPPPPPPPPPPAPPPPPPAPPPPPPPPPPPPPPAPPPPPPAPPPPPPPPPPPPPPAPPPPPPPPAPPPPPPAPPPPPPP'
