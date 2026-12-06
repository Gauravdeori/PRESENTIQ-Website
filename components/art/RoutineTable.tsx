import { routine } from '@/content/sample-data'

/** AI-parsed routine preview (teacher card). */
export function RoutineTable() {
  return (
    <div className="overflow-hidden rounded-lg border border-rule-soft text-sm">
      <div
        aria-hidden="true"
        className="flex justify-between gap-3 bg-ink px-3.5 py-[11px] font-mono text-[11px] text-paper"
      >
        <span>{routine.file}</span>
        <span className="text-on-dark-muted">{routine.status}</span>
      </div>
      <table className="w-full border-collapse">
        <caption className="sr-only">
          Sample timetable parsed by AI from a photo of the printed routine ({routine.file}): 4 of
          22 classes shown
        </caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Time</th>
            <th scope="col">Class and room</th>
          </tr>
        </thead>
        <tbody>
          {routine.rows.map((row) => (
            <tr
              key={`${row.day}-${row.time}`}
              className="border-t border-rule-soft first:border-t-0"
            >
              <td className="w-[50px] py-[11px] pl-3.5 font-mono text-xs text-muted">{row.day}</td>
              <td className="w-[60px] py-[11px] font-mono text-xs">{row.time}</td>
              <td className="py-[11px] pr-3.5">{row.subject}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
