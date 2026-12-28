import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router'

export function BrandMark() {
  return (
    <Link
      to="/"
      aria-label="Everyday English, go to Today"
      className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-2xl text-ink min-[360px]:gap-2.5"
    >
      <span className="inline-flex size-9 flex-none items-center justify-center rounded-[12px] bg-orange text-white min-[360px]:size-10 min-[360px]:rounded-[13px]">
        <MessageCircle size={21} strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap font-display text-[17px] font-bold leading-none tracking-[-0.03em] min-[360px]:text-[19px]">
        Everyday English
      </span>
    </Link>
  )
}
