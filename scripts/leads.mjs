// Lists saved form submissions, newest first: `npm run leads`
// Filter by type: `npm run leads -- demo` (or pilot, question).
import { readFile } from 'node:fs/promises'
import path from 'node:path'

const file = path.resolve(process.env.LEADS_DIR || '.data', 'leads.ndjson')
const only = process.argv[2]

let raw = ''
try {
  raw = await readFile(file, 'utf8')
} catch {
  console.log(`No requests saved yet (${file}).`)
  process.exit(0)
}

const leads = raw
  .split('\n')
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .filter((l) => !only || l.intent === only)
  .reverse()

if (!leads.length) console.log('No matching requests.')
for (const l of leads) {
  const when = new Date(l.receivedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  const pref = [l.preferredDate, l.preferredTime].filter(Boolean).join(' ')
  console.log(`\n[${l.intent.toUpperCase()}] ${when} IST`)
  console.log(`  ${l.name} (${l.role}), ${l.institution}, ${l.location} · ~${l.students} students`)
  console.log(`  ${l.email}${l.phone ? ' · ' + l.phone : ''}`)
  if (pref) console.log(`  Preferred: ${pref}`)
  if (l.message) console.log(`  “${l.message}”`)
}
console.log(`\n${leads.length} request(s) in ${file}`)
