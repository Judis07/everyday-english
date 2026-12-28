import { MessagesSquare } from 'lucide-react'
import { ComingSoonCard } from '../components/ComingSoonCard'

export function PhrasesPage() {
  return (
    <div className="app-column page-padding">
      <header>
        <p className="eyebrow">Everyday phrases</p>
        <h1 className="screen-title mt-2">Phrases</h1>
        <p className="mt-3 max-w-[31rem] text-[17px] leading-relaxed text-muted">
          Useful things to say, sorted by everyday situations.
        </p>
      </header>

      <ComingSoonCard icon={MessagesSquare} title="Your phrases will live here.">
        Soon you can browse 200 everyday phrases, hear each one and practise
        them at any time.
      </ComingSoonCard>
    </div>
  )
}
