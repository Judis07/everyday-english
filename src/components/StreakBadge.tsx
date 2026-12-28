import { Flame } from 'lucide-react'

interface StreakBadgeProps {
  days: number
}

/**
 * Daily streak indicator for the top bar.
 * The count is a placeholder until streaks are wired up in Phase 5.
 */
export function StreakBadge({ days }: StreakBadgeProps) {
  const label = days === 1 ? '1 day' : `${days} days`

  return (
    <div
      role="img"
      aria-label={`Daily streak: ${label}`}
      title="Daily streak"
      className="inline-flex h-11 flex-none items-center gap-1.5 rounded-full bg-forest px-3 text-white shadow-[0_3px_0_0_var(--color-forest-edge)]"
    >
      <Flame
        size={18}
        strokeWidth={2.2}
        fill="currentColor"
        className="flex-none text-orange"
        aria-hidden="true"
      />
      <span className="font-display text-[19px] font-bold leading-none tracking-[-0.02em]">
        {days}
      </span>
    </div>
  )
}
