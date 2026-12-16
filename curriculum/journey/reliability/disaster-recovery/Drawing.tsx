export type Design = 'original' | 'laptop' | 'missing'

// The same sheet is used on the private workbench and in the live record.
export function Drawing({ design }: { design: Design }) {
  if (design === 'missing')
    return (
      <g>
        <rect x="1" y="1" width="82" height="65" rx="3" strokeDasharray="4 3" fill="#faf8ef" />
        <path d="m33 25 18 18m0 -18L33 43" strokeWidth="3" stroke="#98411d" />
      </g>
    )
  const saved = design === 'laptop'
  return (
    <g>
      <path d="M1 1h73l9 9v56H1Z" fill={saved ? '#e5f4ed' : '#e3ecff'} />
      <path d="M74 1v9h9M6 57h71M52 57v9M7 61h16m3 0h8m25 0h13" fill="none" strokeWidth=".8" />
      <g transform={saved ? 'translate(84 0) scale(-1 1)' : undefined}>
        <path d="M9 45 51 9l21 8v29l-21 7Z" fill={saved ? '#afdccc' : '#bcc8e6'} stroke="none" />
        <path d="M30 53 72 17v29l-21 7Z" fill={saved ? '#72bea1' : '#879ecf'} />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} transform={`translate(${i * 6} ${-i * 5})`}>
            <path d="M9 45v-3l6 -3 21 8 -6 3v3Z" fill="#fffdf8" />
            <path d="m9 42 21 8" fill="none" />
          </g>
        ))}
        <path d="M9 42V30L45 2v10M27 27V16" strokeWidth="1.5" fill="none" />
      </g>
    </g>
  )
}
