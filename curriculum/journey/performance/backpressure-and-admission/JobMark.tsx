export function JobMark({ address = false }: { address?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {address ? (
        <>
          <path d="M16 30Q5 18 5 12a11 11 0 1 1 22 0Q27 18 16 30Z" fill="currentColor" />
          <circle cx="16" cy="12" r="4.3" fill="var(--white)" />
        </>
      ) : (
        <>
          <path d="M4 13v15h24V13" fill="#fff5df" />
          <path d="M8 28V18h6v10M18 18h6v5h-6Z" />
          <path d="M2 12 6 4h20l4 8q-3.5 6-7 0-3.5 6-7 0-3.5 6-7 0-3.5 6-7 0Z" fill="#ffda97" />
          <path d="M9 12l2-8m5 8V4m7 8-2-8" />
        </>
      )}
    </svg>
  )
}
