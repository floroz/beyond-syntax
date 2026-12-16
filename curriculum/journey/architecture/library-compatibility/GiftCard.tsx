export function GiftCard({ code }: { code: string }) {
  return (
    <svg
      viewBox="0 0 106 68"
      role="img"
      aria-label={`£25 gift card, code ${code}`}
      fill="#272953"
      stroke="#272953"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <rect x="5" y="6" width="99" height="60" rx="8" fill="#a3a8ef" />
      <rect x="2" y="2" width="99" height="60" rx="8" fill="#fffefa" />
      <path d="M2 25h99v9H2Z" fill="#787eef" />
      <path d="M22 2h10v60H22Z" fill="#787eef" />
      <path d="M27 29C9 32 6 16 15 16q7 0 12 13c6-15 17-17 17-9 0 7-6 10-17 9Z" fill="#ffda71" />
      <path d="m27 28 12 13-7-1-2 6-4-12-8 12-1-7-7 1Z" fill="#ffda71" />
      <circle cx="27" cy="29" r="4.8" fill="#fff3c9" />
      <g textAnchor="middle" stroke="none" fontWeight="700">
        <text x="71" y="21" fontSize="19">
          £25
        </text>
        <text x="71" y="53" fontSize="15" fontFamily="var(--mono)">
          {code}
        </text>
      </g>
    </svg>
  )
}
