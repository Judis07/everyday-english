interface HeroSparksProps {
  className?: string
}

/**
 * Three short orange strokes that draw the eye to the highlighted word.
 * This is our own mark, drawn for this app.
 */
export function HeroSparks({ className = '' }: HeroSparksProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 40 40"
      fill="none"
      className={`pointer-events-none absolute overflow-visible ${className}`}
    >
      <path
        d="M14 22 5 33"
        stroke="var(--color-orange)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M25 20 37 25"
        stroke="var(--color-orange)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M22 11 30 2"
        stroke="var(--color-orange)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
