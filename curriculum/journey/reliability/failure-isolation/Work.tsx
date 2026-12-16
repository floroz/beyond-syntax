import '../response.css'
import './work.css'

export function Work({ job }: { job: string }) {
  const file = job.startsWith('F')
  return (
    <svg className="rr-art rr-job" viewBox="0 0 62 45" aria-hidden="true">
      {file ? (
        <>
          <path d="M3 8h20l6 6h29v28H3Z" fill="#6268c8" />
          <path d="M9 10h43v27H9Z" />
          <path d="M14 15h25m-25 5h31" stroke="#8285be" />
          <path d="M4 42 1 21h58l-2 21Z" fill="#b4ecd8" />
        </>
      ) : (
        <>
          <rect x="3" y="4" width="56" height="37" rx="5" fill="#ffda76" />
          <path d="M4 12h54v6H4Z" fill="#53568f" />
          <rect x="9" y="24" width="10" height="9" rx="2" />
        </>
      )}
      <text x={file ? 30 : 40} y={file ? 37 : 35} style={{ fontSize: 17 }}>
        {job}
      </text>
    </svg>
  )
}

export function Worker({
  id,
  job,
  waiting = false,
}: {
  id: number
  job?: string
  waiting?: boolean
}) {
  return (
    <div className="rr-worker">
      <strong>W{id}</strong>
      <div key={job} className={job ? 'rr-change' : ''}>
        {job && <Work job={job} />}
      </div>
      <span>
        {!job ? 'Free' : waiting ? 'Waiting' : job.startsWith('P') ? 'Calling' : 'Listing'}
      </span>
    </div>
  )
}
