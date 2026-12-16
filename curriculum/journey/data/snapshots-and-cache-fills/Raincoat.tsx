export function Raincoat() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 124 120"
      stroke="#313052"
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M37 33C36 17 45 4 62 4s26 13 25 29" fill="#ffdb54" />
      <path d="M42 29Q44 11 62 11t20 18L62 43Z" fill="#ae6b2e" />
      <path
        d="M42 26 23 34 4 80l19 8 11-27-5 50q33 7 66 0l-5-50 11 27 19-8-19-46-19-8-20 16Z"
        fill="#ffcf46"
      />
      <path d="m23 34 11 27m67-27L90 61M8 73l18 8m72 0 18-8M30 104q32 7 64 0M62 42v72" />
      <path d="m42 26-5 9 14 12 11-5-12-11zm40 0 5 9-14 12-11-5 12-11z" fill="#ffe89a" />
      <path d="M38 72h17v18H38zm31 0h17v18H69z" fill="#f3a934" />
      <path d="M38 72h17v6H38zm31 0h17v6H69z" fill="#ffe89a" />
      <path d="M44 40v13m36-13v13" strokeLinecap="round" />
      {[52, 64, 76, 88, 100].map((y) => (
        <circle key={y} cx="62" cy={y} r="2" fill="#fffefa" />
      ))}
    </svg>
  )
}
