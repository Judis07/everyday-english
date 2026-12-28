import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router'

export function BrandMark() {
  return (
    <Link
      to="/"
      aria-label="Everyday English, go to Today"
      className="inline-flex min-h-11 items-center gap-2.5 rounded-2xl text-ink"
    >
      <span className="relative inline-flex size-10 flex-none items-center justify-center rounded-[13px] bg-forest text-white">
        <MessageCircle size={21} strokeWidth={2.4} aria-hidden="true" />
        <span
          className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-cream bg-orange"
          aria-hidden="true"
        />
      </span>
      <span className="font-display text-[19px] font-bold leading-none tracking-[-0.02em]">
        Everyday English
      </span>
    </Link>
  )
}
