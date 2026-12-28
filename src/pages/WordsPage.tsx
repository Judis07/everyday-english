import { BookOpen } from 'lucide-react'
import { ComingSoonCard } from '../components/ComingSoonCard'

export function WordsPage() {
  return (
    <div className="app-column page-padding">
      <header>
        <p className="eyebrow">Words for today</p>
        <h1 className="screen-title mt-2">Words</h1>
        <p className="mt-3 max-w-[31rem] text-[17px] leading-relaxed text-muted">
          Ten new words each day. Small, useful and easy to say.
        </p>
      </header>

      <ComingSoonCard icon={BookOpen} title="Ten words a day.">
        Soon you can see today&apos;s words, hear them and look back at words
        from other days.
      </ComingSoonCard>
    </div>
  )
}
