import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from './App'

function renderAt(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('app shell and tab navigation', () => {
  it('opens on Today with four tabs and Today marked as the current tab', () => {
    renderAt()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Speak English\s+every day\./,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('img', { name: 'Daily streak: 0 days' }),
    ).toBeInTheDocument()

    const nav = screen.getByRole('navigation', { name: 'Main tabs' })
    expect(within(nav).getAllByRole('link')).toHaveLength(4)

    const today = within(nav).getByRole('link', { name: 'Today' })
    expect(today).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Phrases' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it.each([
    ['Phrases', 'Phrases'],
    ['Words', 'Words'],
    ['Progress', 'Progress'],
  ])('opens the %s tab from the bottom bar', async (tab, heading) => {
    const user = userEvent.setup()
    renderAt()

    const nav = screen.getByRole('navigation', { name: 'Main tabs' })
    await user.click(within(nav).getByRole('link', { name: tab }))

    expect(
      screen.getByRole('heading', { level: 1, name: heading }),
    ).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: tab })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(nav).getByRole('link', { name: 'Today' })).not.toHaveAttribute(
      'aria-current',
    )
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('opens Settings from Today and returns with the back button', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('link', { name: 'Settings' }))

    expect(
      screen.getByRole('heading', { level: 1, name: 'Settings' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('navigation', { name: 'Main tabs' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Back to Today' }))
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Speak English\s+every day\./,
      }),
    ).toBeInTheDocument()
  })

  it('offers a skip link to the main content', () => {
    renderAt()
    const skipLink = screen.getByRole('link', { name: 'Skip to content' })
    expect(skipLink).toHaveAttribute('href', '#main-content')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
  })
})
