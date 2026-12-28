import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BottomNav } from './BottomNav'

/**
 * Shared frame for the four main tabs.
 * On route change we move focus to the main region and scroll to the top.
 */
export function AppShell() {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const hasMounted = useRef(false)

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      return
    }

    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [location.pathname])

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="app-main min-w-0 flex-1 pb-[calc(7.75rem+env(safe-area-inset-bottom))] outline-none sm:pb-36"
      >
        <Outlet />
      </main>

      <BottomNav />
    </div>
  )
}
