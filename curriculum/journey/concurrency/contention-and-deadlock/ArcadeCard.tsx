import './card.css'

export function ArcadeCard({ number, credits }: { number: number; credits: number }) {
  return (
    <div className="arcade-pass">
      <svg viewBox="0 0 136 84" role="img" aria-label={`Card ${number}, ${credits} credits`}>
        <rect x="3" y="4" width="132" height="79" rx="9" fill="#222451" />
        <rect
          x="1"
          y="1"
          width="132"
          height="79"
          rx="9"
          stroke="#222451"
          strokeWidth="2"
          fill={number % 2 ? '#fadb83' : '#afb4ff'}
        />
        <path
          d="M1 42H133V71Q133 80 124 80H10Q1 80 1 71Z"
          fill="#fffefa"
          stroke="#222451"
          strokeWidth="2"
        />
        <path d="M94 9h6v6h6v-3h6v6h5v9h-5v5h-6v-4h-6v4h-6v-5h-5v-9h5Z" fill="#252859" />
        <path d="M96 20h4v4h-4Zm10 0h4v4h-4Z" fill="#fffefa" />
        <text x="12" y="29">
          Card {number}
        </text>
        <text key={credits} x="67" y="67" textAnchor="middle">
          {credits} credits
        </text>
      </svg>
    </div>
  )
}
