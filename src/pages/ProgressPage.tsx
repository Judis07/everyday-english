import { ChartNoAxesColumnIncreasing } from 'lucide-react'
import { ComingSoonCard } from '../components/ComingSoonCard'

export function ProgressPage() {
  return (
    <div className="app-column page-padding">
      <header>
        <p className="eyebrow">Your progress</p>
        <h1 className="screen-title mt-2">Progress</h1>
        <p className="mt-3 max-w-[31rem] text-[17px] leading-relaxed text-muted">
          See your streak, your learned items and your practice days.
        </p>
      </header>

      <ComingSoonCard
        icon={ChartNoAxesColumnIncreasing}
        title="Your progress will show here."
      >
        Soon you can see your streak, the words and phrases you have learned,
        and a simple chart of your week.
      </ComingSoonCard>
    </div>
  )
}
