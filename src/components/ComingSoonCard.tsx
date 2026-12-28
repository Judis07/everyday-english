import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface ComingSoonCardProps {
  icon: LucideIcon
  title: string
  children: ReactNode
}

/**
 * Temporary preview card for screens that arrive in later build phases.
 * Each page replaces this card with its real content.
 */
export function ComingSoonCard({ icon: Icon, title, children }: ComingSoonCardProps) {
  return (
    <section className="surface-card mt-7">
      <span className="icon-chip icon-chip-orange">
        <Icon size={21} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="mt-5 inline-flex items-center rounded-full bg-orange-soft px-3 py-1 text-sm font-semibold leading-none text-ink">
        Next step
      </span>
      <h2 className="card-title mt-3">{title}</h2>
      <p className="mt-2.5 text-base leading-relaxed text-muted">{children}</p>
    </section>
  )
}
