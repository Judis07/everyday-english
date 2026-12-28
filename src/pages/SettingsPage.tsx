import { ArrowLeft, Settings } from 'lucide-react'
import { Link } from 'react-router'
import { ComingSoonCard } from '../components/ComingSoonCard'

export function SettingsPage() {
  return (
    <div className="app-column page-padding pb-12 sm:pb-16">
      <header className="flex items-center gap-3">
        <Link to="/" aria-label="Back to Today" className="icon-button">
          <ArrowLeft size={22} strokeWidth={2.2} aria-hidden="true" />
        </Link>
        <span className="font-display text-[19px] font-bold tracking-[-0.02em] text-ink">
          Everyday English
        </span>
      </header>

      <div className="mt-8">
        <p className="eyebrow">Your app</p>
        <h1 className="screen-title mt-2">Settings</h1>
        <p className="mt-3 max-w-[31rem] text-[17px] leading-relaxed text-muted">
          Choose your daily goal, update the app and keep a copy of your
          progress.
        </p>
      </div>

      <ComingSoonCard icon={Settings} title="Settings are on the way.">
        Soon this page will hold your daily goal, export and import, and reset
        options.
      </ComingSoonCard>
    </div>
  )
}
