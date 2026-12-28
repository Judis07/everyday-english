interface HandUnderlineProps {
  className?: string
}

/**
 * Our own two-stroke hand-drawn underline.
 * The stroke draws in once on load and is static with reduced motion.
 */
export function HandUnderline({ className = '' }: HandUnderlineProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 240 26"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 h-[0.34em] w-full overflow-visible ${className}`}
    >
      <path
        className="underline-stroke"
        pathLength={1}
        d="M4 16.5C55 8.2 129 4.6 235 8.8"
        stroke="var(--color-orange)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        className="underline-stroke"
        pathLength={1}
        style={{ animationDelay: '300ms' }}
        d="M24 22.4C82 15.8 146 13.6 208 15.2"
        stroke="var(--color-orange)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
