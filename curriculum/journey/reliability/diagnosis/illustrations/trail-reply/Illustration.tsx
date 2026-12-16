import { Sequence } from '../../../../shared/Sequence'
import '../../../response.css'
import './trail.css'

const frames = [
  {
    label: '0 ms',
    text: 'The hiker asks for Ridge Trail. P3 left Open · 66 in the cache. The database holds Closed · 67.',
  },
  { label: '2 ms', text: 'The app asks both sources at once. Neither has replied yet.' },
  {
    label: '4 ms',
    text: 'Open · 66 reaches the app from the cache. The database lookup is still running.',
  },
  {
    label: '22 ms',
    text: 'The app finishes sending Open · 66. The trace gives no time for display on the phone.',
  },
  {
    label: '29 ms',
    text: 'Closed · 67 arrives seven milliseconds too late to change the reply already sent.',
  },
]

function Note({
  x,
  y,
  value,
  arriving = false,
}: {
  x: number
  y: number
  value: string
  arriving?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={arriving ? 'rr-arrival' : ''}>
        <rect
          x="-41"
          y="-15"
          width="82"
          height="28"
          rx="4"
          fill={value === '66' ? '#ffde87' : value === '67' ? '#bfebdf' : '#fffefa'}
        />
        <text y="5">{value === '66' ? 'Open 66' : value === '67' ? 'Closed 67' : value}</text>
      </g>
    </g>
  )
}

function Packet({
  fromX,
  fromY,
  dx,
  dy,
  value,
}: {
  fromX: number
  fromY: number
  dx: number
  dy: number
  value: string
}) {
  return (
    <g transform={`translate(${fromX} ${fromY})`}>
      <g className="rr-trail-packet" style={{ offsetPath: `path("M0 0 l${dx} ${dy}")` }}>
        <rect
          x="-17"
          y="-13"
          width="34"
          height="26"
          rx="3"
          fill={value === '66' ? '#ffde87' : value === '67' ? '#bfebdf' : '#fffefa'}
        />
        <text y="6">{value}</text>
      </g>
    </g>
  )
}
export default function Illustration() {
  return (
    <Sequence title="Which answer made it into the reply?" frames={frames}>
      {(step) => (
        <div className="rr-trail" aria-hidden="true">
          <svg className="rr-art" viewBox="0 0 360 254">
            <path d="m88 66 66 45M88 199l66-50m53-19h63" stroke="#8286bd" strokeDasharray="4 5" />
            <text x="49" y="19">
              Cache
            </text>
            <path d="M12 41h26l7 7h43v42H12Z" fill="#777de1" />
            <path d="M18 45V31h63v35H18Z" fill="#fffefa" />
            <path d="M25 37h30m-30 6h21" stroke="#7477b0" />
            <path d="M12 90 6 54h86l-4 36Z" fill="#c6caff" />
            <Note x={49} y={71} value="66" />
            <text x="49" y="166">
              Database
            </text>
            <path d="M13 186v42c0 17 72 17 72 0v-42" fill="#b9bdfa" />
            <ellipse cx="49" cy="186" rx="36" ry="11" fill="#e1e3ff" />
            <Note x={49} y={217} value="67" />
            <text x="178" y="64">
              App
            </text>
            <rect x="131" y="76" width="94" height="108" rx="9" fill="#a9adea" />
            <rect x="128" y="72" width="94" height="108" rx="9" />
            <path d="M128 91h93M138 82h1m7 0h1m7 0h1" strokeWidth="3" />
            <path d="M135 131h80" stroke="#b3b5ce" strokeDasharray="4 5" />
            {step < 2 ? (
              <text x="175" y="118">
                {step === 0 ? 'Ready' : 'Waiting'}
              </text>
            ) : (
              <Note x={175} y={113} value="66" arriving />
            )}
            {step === 4 ? (
              <Note x={175} y={149} value="67" arriving />
            ) : (
              <text x="175" y="155">
                {step > 0 ? 'Waiting' : 'Ready'}
              </text>
            )}
            <text x="310" y="64">
              To hiker
            </text>
            <path d="M267 74h65l20 20v90h-85Z" fill="#fffefa" />
            <path d="M332 74v20h20" fill="#b9bcf9" />
            <circle cx="288" cy="96" r="7" fill="#ffdb72" />
            <path d="m273 124 17-17 8 6 18-21 29 32Z" fill="#c9d1ff" />
            <path d="m305 105 10-13 12 13-9-2-5 5Z" />
            {step >= 3 ? (
              <Note x={309} y={146} value="66" arriving />
            ) : (
              <text x="309" y="152">
                Unsent
              </text>
            )}
            {step >= 3 && (
              <text className="rr-arrival" x="309" y="177">
                22 ms
              </text>
            )}
            {step === 1 && (
              <>
                <Packet value="?" fromX={138} fromY={107} dx={-54} dy={-43} />
                <Packet value="?" fromX={138} fromY={154} dx={-54} dy={48} />
              </>
            )}
            {step === 2 && <Packet value="66" fromX={86} fromY={69} dx={53} dy={40} />}
            {step === 3 && <Packet value="66" fromX={220} fromY={130} dx={54} dy={0} />}
            {step === 4 && <Packet value="67" fromX={86} fromY={203} dx={53} dy={-53} />}
          </svg>
        </div>
      )}
    </Sequence>
  )
}
