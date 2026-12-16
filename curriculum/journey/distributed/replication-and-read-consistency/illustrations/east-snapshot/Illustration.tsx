import { Sequence } from '../../../../shared/Sequence'
import './east.css'

const frames = [
  {
    label: 'Saved',
    text: 'East has both entries on disk. It has only applied through 818, so profile 27 still says Leeds.',
  },
  {
    label: 'Query starts',
    text: 'The query takes its snapshot now. It sees Leeds at revision 7.',
  },
  {
    label: 'Replay 819',
    text: 'East applies an edit to another profile. Profile 27 stays at revision 7.',
  },
  {
    label: 'Replay 820',
    text: 'East applies your edit. A new query would see York. The running query keeps its original view.',
  },
  {
    label: 'Query finishes',
    text: 'The page gets Leeds, revision 7. The query reads the snapshot it took at 818.',
  },
]

function Drive() {
  return (
    <svg
      viewBox="0 0 70 58"
      width="56"
      aria-hidden="true"
      fill="none"
      stroke="#26294e"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path
        d="M5 38 16 8Q17 5 21 5H49Q54 5 55 9L65 38V48Q65 52 61 52H9Q5 52 5 48Z"
        fill="#c6cafa"
      />
      <path d="M5 39Q5 36 9 36H61Q65 36 65 39V48Q65 52 61 52H9Q5 52 5 48Z" fill="#888eed" />
      <ellipse cx="35" cy="21" rx="17" ry="10" fill="#fffdf3" />
      <ellipse cx="35" cy="21" rx="5" ry="3" fill="#b9bdec" />
      <path d="m51 13-11 5 12-1ZM11 43H41M11 47H41" strokeLinecap="round" />
      <circle cx="56" cy="44" r="3" fill="#fece68" />
    </svg>
  )
}

// The same drawing appears in the row and its snapshot until replay changes the row.
function City({ york }: { york: boolean }) {
  return (
    <svg
      viewBox="0 0 146 68"
      aria-hidden="true"
      fill="none"
      stroke="#2d3157"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <circle cx="110" cy="22" r="16" stroke="none" fill="#ffce78" />
      <path d="M7 56V37l12-9 12 9v8l11-8h14v19M95 56V39l9-10 11 11 8-7 14 8v15" fill="#c3c4f7" />
      {york ? (
        <g>
          <path d="M59 57V18l2-8 2 7h3v-4h5v4h5v-4h5v4h3l2-7 2 8v39" fill="#d4d7ff" />
          <path d="M67 24v9m6-9v9m6-9v9" strokeWidth="3" />
          <path
            d="M40 57V25l2-8 2 6h4v-3h4v3h4l2-6 2 8v13l13-10 13 10V25l2-8 2 6h4v-3h4v3h4l2-6 2 8v32"
            fill="#eeefff"
          />
          <path
            d="M46 31v6m7-6v6m40-6v6m7-6v6M46 44v7m7-7v7m40-7v7m7-7v7M60 38v19m26-19v19"
            strokeWidth="2.7"
          />
          <path d="M68 57V49Q68 45 73 42Q78 45 78 49V57" fill="#8185d3" />
          <circle cx="73" cy="37" r="2.5" />
        </g>
      ) : (
        <g>
          <path d="M58 43V20h30v23M56 20Q61 15 62 10H84Q85 15 90 20Z" fill="#a5a9df" />
          <path d="M63 10q8-10 20 0M73 5V2" />
          <circle cx="73" cy="27" r="6" fill="#fffdf5" />
          <path d="M73 24v3l3 1" />
          <path d="M33 57V37h80v20M30 37l10-4h66l10 4Z" fill="#eddaa9" />
          <path
            d="M44 38v16m8-16v16m8-16v16m9-16v16m8-16v16m9-16v16m8-16v16m8-16v16"
            strokeWidth="3"
          />
          <path d="M34 54h78" />
        </g>
      )}
      <path d="M3 57h140m-118 5h61m9 0h19" />
    </svg>
  )
}

function Profile({ york }: { york: boolean }) {
  return (
    <div className="east-postcard">
      <City york={york} />
      <span>{york ? 'York' : 'Leeds'}</span>
      Revision {york ? 8 : 7}
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="One refresh while East catches up" frames={frames}>
      {(step) => {
        const applied = step >= 3 ? 820 : step === 2 ? 819 : 818
        const replaying = step === 2 || step === 3
        return (
          <div className="east-desk">
            <div className="east-disk">
              <Drive />
              <b>East’s log on disk</b>
              <div>
                <b>819</b> Other profile
              </div>
              <div>
                <b>820</b> 27 → York
              </div>
            </div>
            <div className="east-layer east-through" key={applied}>
              {replaying && (
                <span className="east-before" aria-hidden="true">
                  East · Applied {applied - 1}
                </span>
              )}
              <span>East · Applied {applied}</span>
            </div>
            <div className="east-pair">
              <div>
                <strong>Profile 27 now</strong>
                <div className="east-layer">
                  {step === 3 && (
                    <div className="east-before" aria-hidden="true">
                      <Profile york={false} />
                    </div>
                  )}
                  <Profile york={applied === 820} />
                </div>
                <span>Live on East</span>
              </div>
              <div>
                <strong>{step === 4 ? 'Page shows' : 'Snapshot'}</strong>
                <div className="east-view" data-taking={step === 1}>
                  {step > 0 ? <Profile york={false} /> : 'No query yet'}
                </div>
                <span>{step ? 'As of 818' : '—'}</span>
              </div>
            </div>
            {replaying && (
              <b key={step} data-entry={applied} aria-hidden="true" className="east-entry">
                {applied}
              </b>
            )}
          </div>
        )
      }}
    </Sequence>
  )
}
