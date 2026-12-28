import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  House,
  MessagesSquare,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router'

interface Tab {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

const tabs: Tab[] = [
  { to: '/', label: 'Today', icon: House, end: true },
  { to: '/phrases', label: 'Phrases', icon: MessagesSquare },
  { to: '/words', label: 'Words', icon: BookOpen },
  { to: '/progress', label: 'Progress', icon: ChartNoAxesColumnIncreasing },
]

export function BottomNav() {
  return (
    <nav
      aria-label="Main tabs"
      className="fixed inset-x-0 bottom-0 z-40 px-2 pb-[env(safe-area-inset-bottom)] sm:px-6 sm:pb-5"
    >
      <div className="mx-auto max-w-[600px] rounded-t-[24px] border border-b-0 border-line bg-card p-1.5 sm:rounded-[24px] sm:border-b sm:shadow-[0_4px_0_0_var(--color-line)]">
        <ul className="grid grid-cols-4 gap-1">
          {tabs.map(({ to, label, icon: Icon, end }) => (
            <li key={to} className="min-w-0">
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  [
                    'flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-[18px] px-1 py-2 text-base font-semibold leading-none no-underline transition-colors duration-150',
                    isActive
                      ? 'text-forest'
                      : 'text-muted hover:bg-cream hover:text-ink',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={[
                        'inline-flex size-8 flex-none items-center justify-center rounded-[10px] transition-colors duration-150',
                        isActive
                          ? 'bg-forest text-white'
                          : 'bg-cream text-muted',
                      ].join(' ')}
                    >
                      <Icon size={19} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
