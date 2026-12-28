import { ArrowRight, Settings, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { BrandMark } from '../components/BrandMark'
import { HandUnderline } from '../components/HandUnderline'
import { HeroSparks } from '../components/HeroSparks'
import { StreakBadge } from '../components/StreakBadge'

const steps = [
  {
    number: '01',
    title: 'Learn 10 new words',
    text: 'Simple words for everyday life.',
  },
  {
    number: '02',
    title: 'Practise useful phrases',
    text: 'Short, real talks you can use.',
  },
  {
    number: '03',
    title: 'Speak out loud',
    text: 'Listen, repeat and build your confidence.',
  },
]

export function TodayPage() {
  return (
    <div className="app-column page-padding">
      <header className="flex items-center justify-between gap-2">
        <BrandMark />
        <div className="flex flex-none items-center gap-1.5 min-[360px]:gap-2">
          <StreakBadge days={0} />
          <Link to="/settings" aria-label="Settings" className="icon-button">
            <Settings size={22} strokeWidth={2.1} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <motion.section
        aria-labelledby="today-title"
        className="pt-9 sm:pt-12"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-orange-soft px-3.5 py-2 text-base font-semibold leading-none text-ink">
          <span className="size-2 flex-none rounded-full bg-orange" aria-hidden="true" />
          <span className="truncate">A little English, every day</span>
        </p>

        <h1
          id="today-title"
          className="mt-4 font-display text-[40px] font-bold leading-[0.99] tracking-[-0.04em] text-ink sm:text-[52px]"
        >
          Speak English{' '}
          <br />
          <span className="relative inline-block whitespace-nowrap text-forest-edge">
            every day.
            <HandUnderline className="-bottom-[0.2em]" />
            <HeroSparks className="-right-[0.86em] -top-[0.02em] h-[0.58em] w-[0.58em]" />
          </span>
        </h1>

        <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.55] text-muted sm:text-lg">
          Short lessons for real life. Listen, speak and learn in about three
          minutes.
        </p>

        <div className="mt-8">
          {/* Wired to the real session in Phase 4. */}
          <button
            type="button"
            className="btn btn-primary w-full"
            disabled
            aria-describedby="practice-note"
          >
            Start practice
            <ArrowRight size={19} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <p id="practice-note" className="mt-3 text-center text-base text-muted">
            Your first lesson is coming soon.
          </p>
        </div>
      </motion.section>

      <section aria-labelledby="inside-title" className="mt-12">
        <p className="eyebrow">Inside the app</p>
        <h2
          id="inside-title"
          className="mt-2 font-display text-[30px] font-bold leading-[1.05] tracking-[-0.03em] text-ink"
        >
          Three small steps
        </h2>

        <ol className="surface-card mt-5 divide-y divide-line p-0 sm:p-0">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex items-start gap-4 px-5 py-[1.125rem] sm:px-[30px] sm:py-5"
            >
              <span
                className="inline-flex size-11 flex-none items-center justify-center rounded-[14px] bg-orange-soft font-display text-[19px] font-bold leading-none tracking-[-0.02em] text-ink"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="card-title">{step.title}</h3>
                <p className="mt-1 text-base leading-snug text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="forest-panel on-forest mt-5" aria-labelledby="tip-title">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-on-forest-muted">
            A small idea
          </p>
          <span
            className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-orange text-ink"
            aria-hidden="true"
          >
            <Sparkles size={18} strokeWidth={2.2} />
          </span>
        </div>
        <h2
          id="tip-title"
          className="mt-3 max-w-[26rem] font-display text-[28px] font-bold leading-[1.08] tracking-[-0.025em] text-white"
        >
          You do not need to be perfect.
        </h2>
        <p className="mt-3 max-w-[28rem] text-[17px] leading-relaxed text-on-forest-muted">
          You only need to speak. One short lesson a day is enough.
        </p>
      </section>
    </div>
  )
}
