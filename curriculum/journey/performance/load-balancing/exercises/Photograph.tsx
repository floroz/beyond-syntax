import './gallery.css'

// Each click keeps its own landscape, including on the contact sheet.
const light = [
  ['#ffd4ab', '#ffeec0', '#c96758', '#6b3453'],
  ['#b2ddec', '#fff2c2', '#509ba2', '#174d69'],
  ['#cec6fa', '#fff3de', '#9082cc', '#443472'],
  ['#fcdb8f', '#fffbda', '#e57946', '#803a43'],
] as const

function Frame({ id }: { id: number }) {
  const [sky, sun, hill, shadow] = light[(id - 1) % light.length]!
  return (
    <>
      <path fill={sky} d="M0 0h80v54H0z" />
      <circle cx={id % 2 ? 55 : 23} cy={id < 5 ? 16 : 21} r="10" fill={sun} />
      {id % 3 === 1 ? (
        <>
          <path d="M0 39 22 9l21 24 11-7 26 15v13H0Z" fill={hill} />
          <path d="m13 21 9-12 10 12-10-4Z" fill="#fff9ed" />
          <path d="M0 29q25 22 49 9t31-5v21H0Z" fill={shadow} />
        </>
      ) : id % 3 === 2 ? (
        <>
          <path d="M0 29q19-7 38 0t42-7v32H0Z" fill={hill} />
          <path d="M0 39q19 4 39 0t41 0v15H0Z" fill={shadow} />
          <path d="m42 33 12-19v19zm15 0V22l7 11Z" fill="#fff9ed" />
          <path d="M40 35h26l-4 4H44Z" fill={shadow} />
        </>
      ) : (
        <>
          <path d="M0 27Q17 15 42 30t38 1v23H0Z" fill={hill} />
          <path d="M0 46Q22 38 37 39t43-14v29H0Z" fill={shadow} />
          <path d="M20 42V23h13v17Z" fill="#fff5c9" />
          <path d="m17 24 9-8 10 8Zm8 18v-9h4v9Zm19-3 5-24 6 22Z" fill={shadow} />
        </>
      )}
    </>
  )
}

export function Photograph({ id }: { id: number }) {
  return (
    <svg viewBox="0 0 80 54" aria-hidden="true" className="lb-photo">
      {id ? (
        <Frame id={id} />
      ) : (
        <>
          <path fill="#292d52" d="M0 0h80v54H0z" />
          {Array.from({ length: 12 }, (_, i) => (
            <g
              key={i}
              transform={`translate(${3 + 19 * (i % 4)} ${5 + 16 * Math.floor(i / 4)}) scale(.21 .23)`}
            >
              <Frame id={i + 1} />
            </g>
          ))}
        </>
      )}
    </svg>
  )
}
